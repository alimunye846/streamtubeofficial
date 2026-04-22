'use client';

import Link from 'next/link';
import { useMemo } from 'react';
import { useAppStore } from '@/components/AppProvider';

export function CreatorSection() {
  const { videos } = useAppStore();

  const creators = useMemo(() => {
    const map = new Map<string, { name: string; slug: string; niche: string; count: number }>();
    videos.forEach((video) => {
      const existing = map.get(video.creatorSlug);
      if (existing) {
        existing.count += 1;
      } else {
        map.set(video.creatorSlug, {
          name: video.creatorName,
          slug: video.creatorSlug,
          niche: video.category,
          count: 1,
        });
      }
    });
    return Array.from(map.values()).slice(0, 6);
  }, [videos]);

  return (
    <section className="footerSection">
      <div className="sectionHead">
        <div>
          <h2>Top creators</h2>
          <p>Dynamic creator cards generated from the current video library.</p>
        </div>
      </div>
      <div className="creatorGrid">
        {creators.map((creator) => (
          <article key={creator.slug} className="creatorCard">
            <h3 style={{ margin: 0 }}>{creator.name}</h3>
            <div className="meta">{creator.niche}</div>
            <div className="metaSoft">{creator.count} published videos</div>
            <Link className="btnGhost" style={{ marginTop: 14, display: 'inline-block' }} href={`/channel/${creator.slug}`}>
              View channel
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
