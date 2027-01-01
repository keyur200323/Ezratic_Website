// src/components/admin/AdminConsole.tsx

'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import ThemeToggle from '@/components/ui/ThemeToggle';
import { useThemeContext } from '@/components/providers/ThemeProvider';
import { LOGO_DARK, LOGO_LIGHT } from '@/lib/constants';
import type { ContactMessage, MessageStatus } from '@/lib/db';
import '@/styles/contact-admin.css';

type Filter = 'inbox' | MessageStatus | 'all';
type Counts = Record<MessageStatus, number>;
type AuthState = 'checking' | 'signed-out' | 'signed-in';

const STATUS_LABEL: Record<MessageStatus, string> = {
  new: 'New',
  read: 'Read',
  replied: 'Replied',
  archived: 'Archived',
};

const dateFormat = new Intl.DateTimeFormat('en-IN', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
  timeZone: 'Asia/Kolkata',
});

function shortDate(iso: string): string {
  const date = new Date(iso);
  const minutes = Math.round((Date.now() - date.getTime()) / 60000);
  if (minutes < 1) return 'Just now';
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours} h ago`;
  const days = Math.round(hours / 24);
  if (days < 7) return `${days} d ago`;
  return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', timeZone: 'Asia/Kolkata' });
}

function whatsappLink(phone: string): string {
  let digits = phone.replace(/\D/g, '');
  if (digits.length === 10) digits = `91${digits}`; // assume an Indian number
  return `https://wa.me/${digits}`;
}

function pageLabel(path: string | null): string {
  if (!path) return '—';
  const clean = path.split('#')[0].split('?')[0];
  if (clean === '/' || clean === '') return 'Home page';
  if (clean === '/projects') return 'Projects page';
  return clean;
}

/* ---------------- Login ---------------- */

function LoginForm({ onSignedIn }: { onSignedIn: () => void }) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      const response = await fetch('/api/admin/session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      if (response.ok) {
        onSignedIn();
        return;
      }
      const result = await response.json().catch(() => ({}));
      setError(result.error ?? 'Could not sign in.');
    } catch {
      setError('Could not reach the server.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="adm-login">
      <form className="adm-login-card" onSubmit={submit}>
        <span className="mono">ezratic · Admin</span>
        <h1>Sign in to the inbox</h1>
        <label className="cf-field">
          <span className="mono">Password</span>
          <input
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoFocus
          />
        </label>
        {error && <p className="cf-server-error" role="alert">{error}</p>}
        <button className="btn" type="submit" disabled={busy || !password}>
          {busy ? 'Signing in…' : 'Sign in →'}
        </button>
      </form>
    </div>
  );
}

/* ---------------- Message detail ---------------- */

function MessageDetail({
  message,
  onChange,
  onDelete,
  onBack,
}: {
  message: ContactMessage;
  onChange: (id: string, patch: { status?: MessageStatus; note?: string }) => Promise<boolean>;
  onDelete: (id: string) => void;
  onBack: () => void;
}) {
  const [note, setNote] = useState(message.note ?? '');
  const [noteState, setNoteState] = useState<'idle' | 'saving' | 'saved'>('idle');

  useEffect(() => {
    setNote(message.note ?? '');
    setNoteState('idle');
  }, [message.id, message.note]);

  const subject = encodeURIComponent('Re: your message to ezratic');
  const greeting = encodeURIComponent(`Hi ${message.name.split(' ')[0]},\n\n`);

  async function saveNote() {
    setNoteState('saving');
    const ok = await onChange(message.id, { note });
    setNoteState(ok ? 'saved' : 'idle');
  }

  return (
    <article className="adm-detail">
      <button type="button" className="adm-back" onClick={onBack}>
        ← All messages
      </button>

      <header className="adm-detail-head">
        <div>
          <h2>{message.name}</h2>
          <p className="adm-sub">
            {[message.company, message.service].filter(Boolean).join(' · ') || 'No company given'}
          </p>
        </div>
        <span className={`adm-badge s-${message.status}`}>{STATUS_LABEL[message.status]}</span>
      </header>

      <dl className="adm-meta">
        <div>
          <dt className="mono">Email</dt>
          <dd><a href={`mailto:${message.email}`}>{message.email}</a></dd>
        </div>
        <div>
          <dt className="mono">Phone</dt>
          <dd>
            {message.phone ? <a href={`tel:${message.phone}`}>{message.phone}</a> : '—'}
          </dd>
        </div>
        <div>
          <dt className="mono">Received</dt>
          <dd>{dateFormat.format(new Date(message.created_at))}</dd>
        </div>
        <div>
          <dt className="mono">Sent from</dt>
          <dd>{pageLabel(message.source_page)}</dd>
        </div>
      </dl>

      <div className="adm-message">{message.message}</div>

      <div className="adm-actions">
        <a
          className="btn btn-sm"
          href={`mailto:${message.email}?subject=${subject}&body=${greeting}`}
          onClick={() => {
            if (message.status !== 'replied') onChange(message.id, { status: 'replied' });
          }}
        >
          Reply by email
        </a>
        {message.phone && (
          <a
            className="btn btn-sm ghost"
            href={whatsappLink(message.phone)}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp
          </a>
        )}
      </div>

      <div className="adm-section">
        <span className="mono">Status</span>
        <div className="adm-segment" role="group" aria-label="Message status">
          {(Object.keys(STATUS_LABEL) as MessageStatus[]).map((status) => (
            <button
              key={status}
              type="button"
              className={message.status === status ? 'active' : ''}
              aria-pressed={message.status === status}
              onClick={() => onChange(message.id, { status })}
            >
              {STATUS_LABEL[status]}
            </button>
          ))}
        </div>
      </div>

      <div className="adm-section">
        <label className="cf-field">
          <span className="mono">Internal note (only admins see this)</span>
          <textarea
            rows={3}
            value={note}
            maxLength={2000}
            placeholder="e.g. Called on Monday, sending a quote by Friday"
            onChange={(e) => {
              setNote(e.target.value);
              setNoteState('idle');
            }}
          />
        </label>
        <div className="adm-note-row">
          <button
            type="button"
            className="btn btn-sm ghost"
            onClick={saveNote}
            disabled={noteState === 'saving' || note === (message.note ?? '')}
          >
            {noteState === 'saving' ? 'Saving…' : 'Save note'}
          </button>
          {noteState === 'saved' && <span className="mono">Saved</span>}
          <button
            type="button"
            className="adm-delete"
            onClick={() => {
              if (window.confirm(`Delete the message from ${message.name}? This can't be undone.`)) {
                onDelete(message.id);
              }
            }}
          >
            Delete permanently
          </button>
        </div>
      </div>
    </article>
  );
}

/* ---------------- Console ---------------- */

export default function AdminConsole() {
  const { theme, mounted } = useThemeContext();
  const [auth, setAuth] = useState<AuthState>('checking');
  const [filter, setFilter] = useState<Filter>('inbox');
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [counts, setCounts] = useState<Counts>({ new: 0, read: 0, replied: 0, archived: 0 });
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const requestId = useRef(0);
  const messagesRef = useRef<ContactMessage[]>([]);
  useEffect(() => {
    messagesRef.current = messages;
  }, [messages]);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(query.trim()), 300);
    return () => clearTimeout(timer);
  }, [query]);

  const load = useCallback(
    async (append = false, before?: string) => {
      const id = ++requestId.current;
      setLoading(true);
      setError('');
      const params = new URLSearchParams({ status: filter });
      if (debouncedQuery) params.set('q', debouncedQuery);
      if (append && before) params.set('before', before);
      try {
        const response = await fetch(`/api/admin/messages?${params}`, { cache: 'no-store' });
        if (id !== requestId.current) return;
        if (response.status === 401) {
          setAuth('signed-out');
          return;
        }
        const result = await response.json();
        if (!result.ok) throw new Error(result.error);
        setAuth('signed-in');
        setCounts(result.counts);
        setHasMore(result.hasMore);
        setMessages((current) => (append ? [...current, ...result.messages] : result.messages));
      } catch (e) {
        if (id === requestId.current) {
          setError(e instanceof Error && e.message ? e.message : 'Could not load messages.');
          setAuth((a) => (a === 'checking' ? 'signed-in' : a));
        }
      } finally {
        if (id === requestId.current) setLoading(false);
      }
    },
    [filter, debouncedQuery]
  );

  useEffect(() => {
    load();
  }, [load]);

  const selected = useMemo(
    () => messages.find((m) => m.id === selectedId) ?? null,
    [messages, selectedId]
  );

  const updateMessage = useCallback(
    async (id: string, patch: { status?: MessageStatus; note?: string }) => {
      try {
        const response = await fetch(`/api/admin/messages/${id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(patch),
        });
        if (response.status === 401) {
          setAuth('signed-out');
          return false;
        }
        const result = await response.json();
        if (!result.ok) throw new Error(result.error);
        const updated: ContactMessage = result.message;
        const previous = messagesRef.current.find((m) => m.id === id);
        if (previous && previous.status !== updated.status) {
          setCounts((c) => ({
            ...c,
            [previous.status]: Math.max(0, c[previous.status] - 1),
            [updated.status]: c[updated.status] + 1,
          }));
        }
        setMessages((list) => list.map((m) => (m.id === id ? { ...updated, cursor: m.cursor } : m)));
        return true;
      } catch (e) {
        setError(e instanceof Error && e.message ? e.message : 'Could not save the change.');
        return false;
      }
    },
    []
  );

  const deleteMessage = useCallback(async (id: string) => {
    const response = await fetch(`/api/admin/messages/${id}`, { method: 'DELETE' });
    if (response.ok) {
      const removed = messagesRef.current.find((m) => m.id === id);
      if (removed) {
        setCounts((c) => ({ ...c, [removed.status]: Math.max(0, c[removed.status] - 1) }));
      }
      setMessages((list) => list.filter((m) => m.id !== id));
      setSelectedId(null);
    } else {
      setError('Could not delete the message.');
    }
  }, []);

  function openMessage(message: ContactMessage) {
    setSelectedId(message.id);
    if (message.status === 'new') updateMessage(message.id, { status: 'read' });
  }

  async function signOut() {
    await fetch('/api/admin/session', { method: 'DELETE' });
    setMessages([]);
    setSelectedId(null);
    setAuth('signed-out');
  }

  if (auth === 'checking') {
    return <div className="adm-loading mono">Loading…</div>;
  }

  if (auth === 'signed-out') {
    return <LoginForm onSignedIn={() => load()} />;
  }

  const tabs: { key: Filter; label: string; count?: number }[] = [
    { key: 'inbox', label: 'Inbox', count: counts.new + counts.read + counts.replied },
    { key: 'new', label: 'New', count: counts.new },
    { key: 'read', label: 'Read', count: counts.read },
    { key: 'replied', label: 'Replied', count: counts.replied },
    { key: 'archived', label: 'Archived', count: counts.archived },
    { key: 'all', label: 'All' },
  ];

  const csvParams = new URLSearchParams({ status: filter, format: 'csv' });
  if (debouncedQuery) csvParams.set('q', debouncedQuery);

  return (
    <div className={`adm ${selected ? 'has-selection' : ''}`}>
      <header className="adm-top">
        <a href="/" className="adm-brand" aria-label="Back to website">
          <img src={mounted && theme === 'light' ? LOGO_LIGHT : LOGO_DARK} alt="ezratic" />
          <span className="mono">Admin</span>
        </a>
        <div className="adm-top-actions">
          <a className="btn btn-sm ghost" href={`/api/admin/messages?${csvParams}`}>
            Export CSV
          </a>
          <ThemeToggle />
          <button type="button" className="btn btn-sm ghost" onClick={signOut}>
            Sign out
          </button>
        </div>
      </header>

      <div className="adm-toolbar">
        <div className="adm-tabs" role="tablist" aria-label="Filter messages">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={filter === tab.key}
              className={`pj-filter ${filter === tab.key ? 'active' : ''}`}
              onClick={() => {
                setFilter(tab.key);
                setSelectedId(null);
              }}
            >
              {tab.label}
              {tab.count !== undefined && <span className="adm-count">{tab.count}</span>}
            </button>
          ))}
        </div>
        <div className="adm-search">
          <input
            type="search"
            placeholder="Search name, email, company or message"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search messages"
          />
          <button type="button" className="btn btn-sm ghost" onClick={() => load()} disabled={loading}>
            {loading ? 'Loading…' : 'Refresh'}
          </button>
        </div>
      </div>

      {error && <p className="adm-error" role="alert">{error}</p>}

      <div className="adm-body">
        <ul className="adm-list" aria-label="Messages">
          {messages.length === 0 && !loading && (
            <li className="adm-empty">
              {debouncedQuery ? 'No messages match your search.' : 'No messages here yet.'}
            </li>
          )}
          {messages.map((message) => (
            <li key={message.id}>
              <button
                type="button"
                className={`adm-item ${selectedId === message.id ? 'active' : ''} ${message.status === 'new' ? 'unread' : ''}`}
                onClick={() => openMessage(message)}
              >
                <span className={`adm-dot s-${message.status}`} aria-label={STATUS_LABEL[message.status]} />
                <span className="adm-item-main">
                  <span className="adm-item-top">
                    <b>{message.name}</b>
                    <time dateTime={message.created_at}>{shortDate(message.created_at)}</time>
                  </span>
                  <span className="adm-item-sub">
                    {[message.company, message.service].filter(Boolean).join(' · ') || message.email}
                  </span>
                  <span className="adm-item-snippet">{message.message}</span>
                </span>
              </button>
            </li>
          ))}
          {hasMore && (
            <li className="adm-more">
              <button
                type="button"
                className="btn btn-sm ghost"
                disabled={loading}
                onClick={() => {
                  const last = messages[messages.length - 1];
                  if (last?.cursor) load(true, last.cursor);
                }}
              >
                Load older messages
              </button>
            </li>
          )}
        </ul>

        <div className="adm-pane">
          {selected ? (
            <MessageDetail
              message={selected}
              onChange={updateMessage}
              onDelete={deleteMessage}
              onBack={() => setSelectedId(null)}
            />
          ) : (
            <div className="adm-placeholder">
              <span className="mono">Select a message to read it</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
