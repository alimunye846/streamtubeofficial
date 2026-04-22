'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Header } from '@/components/Header';
import { useAppStore } from '@/components/AppProvider';

export default function LoginPage() {
  const { currentUser, login, logout } = useAppStore();
  const router = useRouter();
  const [name, setName] = useState(currentUser?.name ?? 'Demo User');
  const [email, setEmail] = useState(currentUser?.email ?? 'demo@example.com');

  return (
    <div>
      <Header />
      <main className="container" style={{ padding: '36px 0 64px' }}>
        <section className="panel formPanel" style={{ maxWidth: 520 }}>
          <div className="badge">Account</div>
          <h1 style={{ marginTop: 16, marginBottom: 8 }}>{currentUser ? 'You are logged in' : 'Log in to StreamTube Pro'}</h1>
          <p className="meta">This is demo auth backed by local browser storage. Deploys instantly with no server setup.</p>

          <div className="formGrid" style={{ marginTop: 20, gridTemplateColumns: '1fr' }}>
            <input className="input" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
            <input className="input" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
            {!currentUser ? (
              <button
                className="btn"
                type="button"
                onClick={() => {
                  login({ name: name || 'Demo User', email: email || 'demo@example.com' });
                  router.push('/');
                }}
              >
                Continue
              </button>
            ) : (
              <button
                className="btnGhost"
                type="button"
                onClick={() => {
                  logout();
                  router.refresh();
                }}
              >
                Log out
              </button>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
