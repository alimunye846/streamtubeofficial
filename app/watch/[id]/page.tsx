'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Header } from '@/components/Header';
import { Sidebar } from '@/components/Sidebar';
import { useAppStore } from '@/components/AppProvider';

export default function WatchPage({ params }: { params: { id: string } }) {
  const { id } = params;
  const { comments, videos, addComment } = useAppStore();
  const [draftComment, setDraftComment] = useState('');
  const video = videos.find((item) => item.id === id);

  const recommended = useMemo(() => videos.filter((item) => item.id !== id).slice(0, 5), [videos, id]);
  const videoComments = comments.filter((comment) => comment.videoId === id);

  if (!video) {
    return (
      <div>
        <Header />
        <main className="container" style={{ padding: '36px 0 64px' }}>
          <div className="empty">This video was not found. It may have been cleared from browser storage.</div>
        </main>
      </div>
    );
  }

  return (
    <div>
      <Header />
      <div className="container layout">
        <Sidebar />
        <main className="main">
          <div className="watchLayout">
            <section>
              <div className="playerWrap">
                <video controls preload="metadata" poster={video.thumbnailUrl}>
                  <source src={video.videoUrl} type="video/mp4" />
                </video>
              </div>

              <div className="watchInfo">
                <div className="badge">{video.category}</div>
                <h1>{video.title}</h1>
                <div className="meta">{video.views} • {video.uploaded} • <Link href={`/channel/${video.creatorSlug}`}>{video.creatorName}</Link></div>
                <div className="actions">
                  <Link className="btnGhost" href={`/channel/${video.creatorSlug}`}>View channel</Link>
                  <Link className="btnGhost" href="/upload">Upload your own</Link>
                </div>
                <div className="panel comments">
                  <strong>Description</strong>
                  <p className="meta" style={{ lineHeight: 1.7 }}>{video.description}</p>
                </div>
                <div className="panel comments">
                  <strong>Comments</strong>
                  <div style={{ display: 'grid', gap: 12, marginTop: 14 }}>
                    <textarea className="textarea" placeholder="Add a comment" value={draftComment} onChange={(e) => setDraftComment(e.target.value)} style={{ minHeight: 110 }} />
                    <div>
                      <button
                        className="btn"
                        onClick={() => {
                          if (!draftComment.trim()) return;
                          addComment(id, draftComment.trim());
                          setDraftComment('');
                        }}
                      >
                        Post comment
                      </button>
                    </div>
                    {videoComments.map((comment) => (
                      <div key={comment.id} className="comment">
                        <strong>{comment.user}</strong>
                        <p>{comment.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            <aside>
              <div className="sectionHead" style={{ marginTop: 0 }}>
                <div>
                  <h2 style={{ fontSize: 22 }}>Up next</h2>
                </div>
              </div>
              <div className="upNext">
                {recommended.map((item) => (
                  <a key={item.id} className="upCard" href={`/watch/${item.id}`}>
                    <img src={item.thumbnailUrl} alt={item.title} />
                    <div>
                      <h4>{item.title}</h4>
                      <div className="meta">{item.creatorName}</div>
                      <div className="metaSoft">{item.views}</div>
                    </div>
                  </a>
                ))}
              </div>
            </aside>
          </div>
        </main>
      </div>
    </div>
  );
}
