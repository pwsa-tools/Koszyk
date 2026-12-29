// Real-Time Cloud Sync via Supabase (Auth + Postgres + Realtime + Offline Queue)

const SUPABASE_URL = 'https://hsdjapxxpigtvyvtqvge.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_n_QQ0ldRI_HrjVU0JbD0Pg_RWDlGjSf';
const SUPABASE_CDN = 'https://esm.sh/@supabase/supabase-js@2.49.4';

export class CloudSync {
  constructor(store) {
    this.store = store;
    this.client = null;
    this.user = null;
    this.channel = null;
    this.status = 'local'; // 'local' | 'connecting' | 'synced' | 'syncing' | 'offline' | 'error'
    this.statusListeners = new Set();
    this.clientId = 'dev-' + Math.random().toString(36).slice(2, 10);
    this.pushTimer = null;
    this.pendingPush = false;
    this.isApplyingRemote = false;

    window.addEventListener('online', () => {
      if (this.user && this.pendingPush) {
        this.pushNow();
      } else if (this.user) {
        this.pullAndSubscribe();
      }
    });

    window.addEventListener('offline', () => {
      if (this.user) this.setStatus('offline');
    });
  }

  onStatusChange(fn) {
    this.statusListeners.add(fn);
    return () => this.statusListeners.delete(fn);
  }

  setStatus(status) {
    this.status = status;
    for (const fn of this.statusListeners) fn(status, this.user);
  }

  async init() {
    try {
      const mod = await import(SUPABASE_CDN);
      this.client = mod.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: true,
        },
      });

      // Listen for auth state changes
      this.client.auth.onAuthStateChange((_event, session) => {
        const nextUser = session?.user || null;
        const prevId = this.user?.id || null;
        this.user = nextUser;

        if (nextUser && nextUser.id !== prevId) {
          this.pullAndSubscribe();
        } else if (!nextUser) {
          this.unsubscribeRealtime();
          this.setStatus('local');
        }
      });

      // Check existing session
      const { data } = await this.client.auth.getSession();
      this.user = data?.session?.user || null;
      if (this.user) {
        await this.pullAndSubscribe();
      } else {
        this.setStatus('local');
      }
    } catch {
      // Offline or CDN unavailable — stay gracefully in local-only mode
      this.setStatus(navigator.onLine ? 'local' : 'offline');
    }
  }

  async signUp(email, password) {
    if (!this.client) await this.init();
    if (!this.client) return { error: { message: 'Offline — cannot reach Supabase.' } };
    const { data, error } = await this.client.auth.signUp({ email, password });
    return { data, error };
  }

  async signIn(email, password) {
    if (!this.client) await this.init();
    if (!this.client) return { error: { message: 'Offline — cannot reach Supabase.' } };
    const { data, error } = await this.client.auth.signInWithPassword({ email, password });
    return { data, error };
  }

  async signOut() {
    if (!this.client) return;
    this.unsubscribeRealtime();
    await this.client.auth.signOut();
    this.user = null;
    this.setStatus('local');
  }

  async pullAndSubscribe() {
    if (!this.client || !this.user) return;
    if (!navigator.onLine) {
      this.setStatus('offline');
      return;
    }

    this.setStatus('connecting');
    try {
      const { data, error } = await this.client
        .from('user_shopping_state')
        .select('state, updated_at, client_id')
        .eq('user_id', this.user.id)
        .maybeSingle();

      if (error) throw error;

      if (data && data.state && Array.isArray(data.state.lists) && data.state.lists.length > 0) {
        this.isApplyingRemote = true;
        this.store.applyRemoteState(data.state);
        this.isApplyingRemote = false;
      } else {
        // First time syncing this account — push current local lists up
        await this.pushNow();
      }

      this.subscribeRealtime();
      this.setStatus('synced');
    } catch {
      this.setStatus(navigator.onLine ? 'error' : 'offline');
    }
  }

  subscribeRealtime() {
    if (!this.client || !this.user) return;
    this.unsubscribeRealtime();

    this.channel = this.client
      .channel(`koszyk-sync-${this.user.id}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'user_shopping_state',
          filter: `user_id=eq.${this.user.id}`,
        },
        (payload) => {
          const row = payload.new;
          if (!row || !row.state) return;
          if (row.client_id === this.clientId) return; // Ignore our own echo
          this.isApplyingRemote = true;
          this.store.applyRemoteState(row.state);
          this.isApplyingRemote = false;
          this.setStatus('synced');
        }
      )
      .subscribe();
  }

  unsubscribeRealtime() {
    if (this.channel && this.client) {
      this.client.removeChannel(this.channel);
      this.channel = null;
    }
  }

  schedulePush() {
    if (this.isApplyingRemote || !this.user) return;
    this.pendingPush = true;
    if (!navigator.onLine) {
      this.setStatus('offline');
      return;
    }
    this.setStatus('syncing');
    clearTimeout(this.pushTimer);
    this.pushTimer = setTimeout(() => this.pushNow(), 300);
  }

  async pushNow() {
    if (!this.client || !this.user) return;
    if (!navigator.onLine) {
      this.pendingPush = true;
      this.setStatus('offline');
      return;
    }
    try {
      this.setStatus('syncing');
      const payload = this.store.getSyncablePayload();
      const { error } = await this.client
        .from('user_shopping_state')
        .upsert(
          {
            user_id: this.user.id,
            state: payload,
            client_id: this.clientId,
          },
          { onConflict: 'user_id' }
        );
      if (error) throw error;
      this.pendingPush = false;
      this.setStatus('synced');
    } catch {
      this.pendingPush = true;
      this.setStatus(navigator.onLine ? 'error' : 'offline');
    }
  }
}
