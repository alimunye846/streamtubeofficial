import Link from 'next/link';
import { Video } from '@/lib/data';

export function VideoCard({ video }: { video: Video }) {
  return (
    <article className="videoCard">
      <Link href={`/watch/${video.id}`}>
        <div className="thumbWrap">
          <img className="thumb" src={video.thumbnailUrl} alt={video.title} />
          <div className="duration">{video.duration}</div>
        </div>
      </Link>
      <div className="videoBody">
        <Link href={`/watch/${video.id}`}>
          <h3>{video.title}</h3>
        </Link>
        <div className="meta">{video.creatorName}</div>
        <div className="metaSoft">{video.views} • {video.uploaded}</div>
      </div>
    </article>
  );
}
