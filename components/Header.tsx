'use client';

import Link from 'next/link';
import { Search } from 'lucide-react';
import { useAppStore } from '@/components/AppProvider';

export function Header() {
  const { currentUser, logout } = useAppStore();

  return (
    <header className="header">
      <div className="container headerInner">
        <Link href="/" className="brand">
          <div className="logo">S</div>
          <div className="brandText">
            <strong>StreamTube Pro</strong>
            <span>Deployable starter</span>
          </div>
        </Link>

        <div className="searchBar">
          <Search size={18} color="rgba(255,255,255,0.42)" />
          <input placeholder="Search videos, creators, categories" />
        </div>

        <div className="headerActions">
          <Link href="/upload" className="btnGhost">Upload</Link>
          {currentUser ? (
            <button className="btnSoft" onClick={logout}>Log out {currentUser.name}</button>
          ) : (
            <Link href="/login" className="btn">Log in</Link>
          )}
        </div>
      </div>
    </header>
  );
}
