'use client';

import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Header } from '@/components/Header';
import { useAppStore } from '@/components/AppProvider';

export default function UploadPage() {
  const { addVideo, categories, currentUser } = useAppStore();
  const router = useRouter();
  const filteredCategories = categories.filter((category) => category !== 'All');
  const [title, setTitle] = useState('');
  const [creatorName, setCreatorName] = useState(currentUser?.name || 'Demo Creator');
  const [category, setCategory] = useState(filteredCategories[0] || 'Trending');
  const [videoUrl, setVideoUrl] = useState('');
  const [thumbnailUrl, setThumbnailUrl] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!title || !creatorName || !videoUrl || !thumbnailUrl || !description) {
      setError('Fill in all fields before publishing.');
      return;
    }
    const id = addVideo({
      title,
      creatorName,
      category,
      videoUrl,
      thumbnailUrl,
      description,
      duration: '00:30',
    });
    router.push(`/watch/${id}`);
  }

  return (
    <div>
      <Header />
      <main className="container" style={{ padding: '28px 0 56px' }}>
        <section className="panel formPanel">
          <div className="badge">Upload flow</div>
          <h1 style={{ marginTop: 16, marginBottom: 8 }}>Upload a video</h1>
          <p className="meta">Publish a video instantly using your own legal MP4 or streaming URL. Data is saved in local browser storage.</p>

          <form className="formGrid" style={{ marginTop: 20 }} onSubmit={handleSubmit}>
            <input className="input" placeholder="Video title" value={title} onChange={(e) => setTitle(e.target.value)} />
            <input className="input" placeholder="Creator name" value={creatorName} onChange={(e) => setCreatorName(e.target.value)} />
            <select className="select" value={category} onChange={(e) => setCategory(e.target.value)}>
              {filteredCategories.map((item) => <option key={item}>{item}</option>)}
            </select>
            <input className="input" placeholder="Video URL (.mp4 or streaming URL)" value={videoUrl} onChange={(e) => setVideoUrl(e.target.value)} />
            <input className="input full" placeholder="Thumbnail image URL" value={thumbnailUrl} onChange={(e) => setThumbnailUrl(e.target.value)} />
            <textarea className="textarea" placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
            {error ? <div className="full" style={{ color: '#fca5a5' }}>{error}</div> : null}
            <div className="full" style={{ display: 'flex', gap: 12 }}>
              <button className="btn" type="submit">Publish</button>
              <button className="btnGhost" type="button" onClick={() => router.push('/')}>Cancel</button>
            </div>
          </form>
        </section>
      </main>
    </div>
  );
}
