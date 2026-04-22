export type Video = {
  id: string;
  title: string;
  creatorName: string;
  creatorSlug: string;
  category: string;
  views: string;
  uploaded: string;
  duration: string;
  thumbnailUrl: string;
  videoUrl: string;
  description: string;
};

export type Comment = {
  id: string;
  videoId: string;
  user: string;
  text: string;
};

export type DemoUser = {
  name: string;
  email: string;
};
