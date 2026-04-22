'use client';

import { Header } from '@/components/Header';
import { Sidebar } from '@/components/Sidebar';
import { VideoGrid } from '@/components/VideoGrid';
import { useAppStore } from '@/components/AppProvider';

export default function ChannelPage({ params }: { params: { slug: string } }) {
  const { slug } = params;
  const { videos } = useAppStore();
  const channelVideos = videos.filter((video) => video.creatorSlug === slug);
  const name = channelVideos[0]?.creatorName ?? 'Channel';

  return (
    <div>
      <Header />
      <div className="container layout">
        <Sidebar />
        <main className="main">
          <section className="panel" style={{ padding: 28 }}>
            <div className="badge">Creator channel</div>
            <h1 style={{ marginBottom: 6 }}>{name}</h1>
            <p className="meta">Dynamic channel page generated from the current local video library.</p>
          </section>

          <section style={{ marginTop: 28 }}>
            <div className="sectionHead">
              <div>
                <h2>Published videos</h2>
                <p>{channelVideos.length} videos</p>
              </div>
            </div>
            {channelVideos.length ? <VideoGrid videos={channelVideos} /> : <div className="empty">No videos found for this channel yet.</div>}
          </section>
        </main>
      </div>
    </div>
  );
}
