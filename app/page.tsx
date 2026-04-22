'use client';

import { useMemo, useState } from 'react';
import { Header } from '@/components/Header';
import { Sidebar } from '@/components/Sidebar';
import { CategoryPills } from '@/components/CategoryPills';
import { VideoGrid } from '@/components/VideoGrid';
import { CreatorSection } from '@/components/CreatorSection';
import { useAppStore } from '@/components/AppProvider';

export default function HomePage() {
  const { categories, videos } = useAppStore();
  const [activeCategory, setActiveCategory] = useState('All');
  const [query, setQuery] = useState('');

  const heroVideo = videos[0];
  const filteredVideos = useMemo(() => {
    const q = query.toLowerCase();
    return videos.filter((video) => {
      const matchesCategory = activeCategory === 'All' || video.category === activeCategory;
      const matchesQuery = !q || [video.title, video.creatorName, video.category].some((item) => item.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [videos, activeCategory, query]);

  return (
    <div>
      <Header />
      <div className="container layout">
        <Sidebar />
        <main className="main">
          <section className="hero">
            <div>
              <div className="badge">Deployable Next.js starter</div>
              <h1>StreamTube Pro — demo auth, local uploads, and deploy-ready pages.</h1>
              <p>
                Log in with any email, publish your own legal video URLs, and keep everything saved in browser storage.
                This makes the starter useful immediately on Vercel before you add a real backend.
              </p>
              <div className="actions">
                <a className="btn" href={heroVideo ? `/watch/${heroVideo.id}` : '/upload'}>Start watching</a>
                <a className="btnGhost" href="/upload">Upload a video</a>
              </div>
            </div>
            <a className="heroImage" href={heroVideo ? `/watch/${heroVideo.id}` : '/upload'}>
              {heroVideo ? <img src={heroVideo.thumbnailUrl} alt={heroVideo.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : null}
            </a>
          </section>

          <section style={{ marginTop: 28 }}>
            <div className="sectionHead">
              <div>
                <h2>Search and filter</h2>
                <p>Client-side filtering powered by live app state.</p>
              </div>
            </div>
            <div className="panel" style={{ padding: 18 }}>
              <input className="input" placeholder="Search videos, creators, categories" value={query} onChange={(e) => setQuery(e.target.value)} />
              <div style={{ marginTop: 14 }}>
                <CategoryPills categories={categories} active={activeCategory} onSelect={setActiveCategory} />
              </div>
            </div>
          </section>

          <section style={{ marginTop: 28 }}>
            <div className="sectionHead">
              <div>
                <h2>Recommended videos</h2>
                <p>Includes demo content plus any videos you upload from the upload page.</p>
              </div>
              <div className="metaSoft">{filteredVideos.length} videos</div>
            </div>
            <VideoGrid videos={filteredVideos} />
          </section>

          <CreatorSection />
        </main>
      </div>
    </div>
  );
}
