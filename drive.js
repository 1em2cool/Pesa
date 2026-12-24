(() => {
  'use strict';

  const DRIVE_META_KEY = 'pesa.drive.v1';
  const BACKUP_FILENAME = 'pesa-backup.json';
  const DRIVE_SCOPE = 'https://www.googleapis.com/auth/drive.file';
  const GIS_SCRIPT_URL = 'https://accounts.google.com/gsi/client';
  const DRIVE_API = 'https://www.googleapis.com/drive/v3/files';
  const DRIVE_UPLOAD_API = 'https://www.googleapis.com/upload/drive/v3/files';

  let meta = loadMeta();
  let accessToken = null;
  let tokenExpiresAt = 0;
  let tokenClient = null;
  let tokenClientIdLoaded = null;
  let gisLoadPromise = null;
  let syncing = false;
  let lastError = '';
  let autoTimer = null;
  let payloadProvider = null;
  const listeners = new Set();

  function defaultMeta() {
    return {
      clientId: '',
      fileId: '',
      lastBackupAt: '',
      autoBackup: true,
      dirty: false
    };
  }

  function loadMeta() {
    try {
      const raw = localStorage.getItem(DRIVE_META_KEY);
      if (!raw) return defaultMeta();
      const p = JSON.parse(raw);
      return {
        clientId: typeof p.clientId === 'string' ? p.clientId.trim() : '',
        fileId: typeof p.fileId === 'string' ? p.fileId.trim() : '',
        lastBackupAt: typeof p.lastBackupAt === 'string' ? p.lastBackupAt : '',
        autoBackup: p.autoBackup !== undefined ? Boolean(p.autoBackup) : true,
        dirty: Boolean(p.dirty)
      };
    } catch {
      return defaultMeta();
    }
  }

  function saveMeta() {
    try {
      localStorage.setItem(DRIVE_META_KEY, JSON.stringify(meta));
    } catch {}
    emit();
  }

  function hasValidToken() {
    return Boolean(accessToken && Date.now() < tokenExpiresAt);
  }

  function getStatus() {
    return {
      configured: Boolean(meta.clientId),
      clientId: meta.clientId,
      connected: hasValidToken(),
      syncing,
      autoBackup: meta.autoBackup,
      dirty: meta.dirty,
      lastBackupAt: meta.lastBackupAt,
      fileId: meta.fileId,
      lastError
    };
  }

  function emit() {
    const snap = getStatus();
    listeners.forEach(fn => {
      try { fn(snap); } catch {}
    });
  }

  function subscribe(fn) {
    listeners.add(fn);
    fn(getStatus());
    return () => listeners.delete(fn);
  }

  function setPayloadProvider(fn) {
    payloadProvider = fn;
  }

  function configure({ clientId, autoBackup }) {
    const cleaned = typeof clientId === 'string' ? clientId.trim() : meta.clientId;
    if (cleaned !== meta.clientId) {
      // Client ID changed: reset session token and cached client
      accessToken = null;
      tokenExpiresAt = 0;
      tokenClient = null;
      tokenClientIdLoaded = null;
      meta.clientId = cleaned;
      if (!cleaned) meta.fileId = '';
    }
    if (typeof autoBackup === 'boolean') {
      meta.autoBackup = autoBackup;
    }
    lastError = '';
    saveMeta();
  }

  function disconnect() {
    clearTimeout(autoTimer);
    if (accessToken && window.google?.accounts?.oauth2?.revoke) {
      try { window.google.accounts.oauth2.revoke(accessToken, () => {}); } catch {}
    }
    accessToken = null;
    tokenExpiresAt = 0;
    lastError = '';
    emit();
  }

  function loadGIS() {
    if (window.google?.accounts?.oauth2) return Promise.resolve();
    if (!navigator.onLine) return Promise.reject(new Error('You are offline. Connect to the internet to sync with Google Drive.'));
    if (gisLoadPromise) return gisLoadPromise;

    gisLoadPromise = new Promise((resolve, reject) => {
      const existing = document.querySelector(`script[src="${GIS_SCRIPT_URL}"]`);
      if (existing) {
        existing.addEventListener('load', () => resolve(), { once: true });
        existing.addEventListener('error', () => { gisLoadPromise = null; reject(new Error('Could not load Google Sign-In script.')); }, { once: true });
        return;
      }
      const s = document.createElement('script');
      s.src = GIS_SCRIPT_URL;
      s.async = true;
      s.defer = true;
      const timer = setTimeout(() => {
        gisLoadPromise = null;
        reject(new Error('Google Sign-In timed out. Check your connection.'));
      }, 12000);
      s.onload = () => { clearTimeout(timer); resolve(); };
      s.onerror = () => { clearTimeout(timer); gisLoadPromise = null; reject(new Error('Could not load Google Sign-In script.')); };
      document.head.appendChild(s);
    });
    return gisLoadPromise;
  }

  async function ensureToken(interactive = true) {
    if (hasValidToken()) return accessToken;
    if (!meta.clientId) throw new Error('Add your Google OAuth Client ID first.');
    if (!navigator.onLine) throw new Error('You are offline.');
    if (!interactive) throw new Error('Drive session expired.');

    await loadGIS();
    if (!window.google?.accounts?.oauth2) {
      throw new Error('Google Identity Services unavailable.');
    }

    return new Promise((resolve, reject) => {
      let settled = false;
      const finish = (err, tok) => {
        if (settled) return;
        settled = true;
        if (err) reject(err);
        else resolve(tok);
      };

      if (!tokenClient || tokenClientIdLoaded !== meta.clientId) {
        tokenClientIdLoaded = meta.clientId;
        tokenClient = window.google.accounts.oauth2.initTokenClient({
          client_id: meta.clientId,
          scope: DRIVE_SCOPE,
          callback: () => {}
        });
      }

      tokenClient.callback = resp => {
        if (resp.error) {
          const msg = resp.error === 'access_denied'
            ? 'Google Drive access was cancelled.'
            : `Google sign-in failed (${resp.error}).`;
          finish(new Error(msg));
          return;
        }
        accessToken = resp.access_token;
        const expiresIn = Number(resp.expires_in) || 3500;
        tokenExpiresAt = Date.now() + Math.max(60, expiresIn - 60) * 1000;
        lastError = '';
        emit();
        finish(null, accessToken);
      };

      tokenClient.error_callback = err => {
        const msg = err?.type === 'popup_closed'
          ? 'Sign-in popup was closed.'
          : err?.type === 'popup_failed_to_open'
            ? 'Allow popups to connect Google Drive.'
            : 'Could not open Google sign-in.';
        finish(new Error(msg));
      };

      tokenClient.requestAccessToken({ prompt: '' });
    });
  }

  async function driveFetch(url, options = {}, token) {
    const res = await fetch(url, {
      ...options,
      headers: {
        Authorization: `Bearer ${token}`,
        ...(options.headers || {})
      }
    });
    if (res.status === 401) {
      accessToken = null;
      tokenExpiresAt = 0;
      emit();
      throw new Error('Drive session expired. Tap Backup to reconnect.');
    }
    return res;
  }

  async function findBackupFile(token) {
    const q = encodeURIComponent(`name='${BACKUP_FILENAME}' and trashed=false`);
    const url = `${DRIVE_API}?q=${q}&spaces=drive&fields=files(id,name,modifiedTime,size)&orderBy=modifiedTime desc&pageSize=5`;
    const res = await driveFetch(url, {}, token);
    if (!res.ok) throw new Error(`Drive search failed (HTTP ${res.status}).`);
    const data = await res.json();
    return Array.isArray(data.files) && data.files.length ? data.files[0] : null;
  }

  async function createBackupFile(jsonStr, token) {
    const boundary = 'pesa_boundary_' + Date.now();
    const metadata = JSON.stringify({
      name: BACKUP_FILENAME,
      mimeType: 'application/json',
      description: 'Pesa Daily expense & wealth backup'
    });
    const body =
      `--${boundary}\r\n` +
      `Content-Type: application/json; charset=UTF-8\r\n\r\n` +
      `${metadata}\r\n` +
      `--${boundary}\r\n` +
      `Content-Type: application/json; charset=UTF-8\r\n\r\n` +
      `${jsonStr}\r\n` +
      `--${boundary}--`;

    const res = await driveFetch(`${DRIVE_UPLOAD_API}?uploadType=multipart&fields=id,modifiedTime`, {
      method: 'POST',
      headers: { 'Content-Type': `multipart/related; boundary=${boundary}` },
      body
    }, token);
    if (!res.ok) throw new Error(`Drive upload failed (HTTP ${res.status}).`);
    return res.json();
  }

  async function updateBackupFile(fileId, jsonStr, token) {
    const res = await driveFetch(`${DRIVE_UPLOAD_API}/${encodeURIComponent(fileId)}?uploadType=media&fields=id,modifiedTime`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json; charset=UTF-8' },
      body: jsonStr
    }, token);
    if (res.status === 404) return null; // File was deleted in Drive; caller will recreate
    if (!res.ok) throw new Error(`Drive update failed (HTTP ${res.status}).`);
    return res.json();
  }

  async function backupNow(payloadObj, { interactive = true } = {}) {
    if (syncing) return null;
    syncing = true;
    lastError = '';
    emit();

    try {
      const token = await ensureToken(interactive);
      const jsonStr = JSON.stringify(payloadObj, null, 2);

      let result = null;
      if (meta.fileId) {
        result = await updateBackupFile(meta.fileId, jsonStr, token);
      }
      if (!result) {
        const existing = await findBackupFile(token);
        if (existing?.id) {
          result = await updateBackupFile(existing.id, jsonStr, token);
        }
      }
      if (!result) {
        result = await createBackupFile(jsonStr, token);
      }

      meta.fileId = result.id || meta.fileId;
      meta.lastBackupAt = result.modifiedTime || new Date().toISOString();
      meta.dirty = false;
      syncing = false;
      lastError = '';
      saveMeta();
      return result;
    } catch (err) {
      syncing = false;
      lastError = err.message || 'Drive backup failed.';
      emit();
      throw err;
    }
  }

  async function restoreNow() {
    if (syncing) return null;
    syncing = true;
    lastError = '';
    emit();

    try {
      const token = await ensureToken(true);
      let file = null;
      if (meta.fileId) {
        const metaRes = await driveFetch(`${DRIVE_API}/${encodeURIComponent(meta.fileId)}?fields=id,name,modifiedTime,trashed`, {}, token);
        if (metaRes.ok) {
          const f = await metaRes.json();
          if (f && !f.trashed) file = f;
        }
      }
      if (!file) {
        file = await findBackupFile(token);
      }
      if (!file?.id) {
        throw new Error(`No ${BACKUP_FILENAME} found in Google Drive.`);
      }

      const contentRes = await driveFetch(`${DRIVE_API}/${encodeURIComponent(file.id)}?alt=media`, {}, token);
      if (!contentRes.ok) throw new Error(`Could not download backup (HTTP ${contentRes.status}).`);
      const parsed = await contentRes.json();

      meta.fileId = file.id;
      syncing = false;
      lastError = '';
      saveMeta();
      return { data: parsed, modifiedTime: file.modifiedTime || '', fileId: file.id };
    } catch (err) {
      syncing = false;
      lastError = err.message || 'Drive restore failed.';
      emit();
      throw err;
    }
  }

  function markDirty() {
    if (!meta.clientId) return;
    meta.dirty = true;
    saveMeta();

    clearTimeout(autoTimer);
    if (meta.autoBackup && hasValidToken() && navigator.onLine && typeof payloadProvider === 'function') {
      autoTimer = setTimeout(() => {
        if (!meta.dirty || syncing || !hasValidToken() || !navigator.onLine) return;
        const payload = payloadProvider();
        if (payload) {
          backupNow(payload, { interactive: false }).catch(() => {});
        }
      }, 4500);
    }
  }

  function canWebShare() {
    try {
      if (typeof navigator.share !== 'function' || typeof navigator.canShare !== 'function') return false;
      const probe = new File(['{}'], 'pesa.json', { type: 'application/json' });
      return navigator.canShare({ files: [probe] });
    } catch {
      return false;
    }
  }

  async function shareBackupFile(filename, jsonStr) {
    const file = new File([jsonStr], filename, { type: 'application/json' });
    await navigator.share({
      title: 'Pesa Daily Backup',
      text: 'Pesa Daily expense & wealth JSON backup',
      files: [file]
    });
  }

  window.PesaDrive = {
    BACKUP_FILENAME,
    getStatus,
    subscribe,
    setPayloadProvider,
    configure,
    disconnect,
    backupNow,
    restoreNow,
    markDirty,
    canWebShare,
    shareBackupFile
  };
})();
