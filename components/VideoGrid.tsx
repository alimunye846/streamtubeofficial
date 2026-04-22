import { Video } from '@/lib/data';
import { VideoCard } from '@/components/VideoCard';

export function VideoGrid({ videos }: { videos: Video[] }) {
  return (
    <div className="videoGrid">
      {videos.map((video) => (
        <VideoCard key={video.id} video={video} />
      ))}
    </div>
  );
}
