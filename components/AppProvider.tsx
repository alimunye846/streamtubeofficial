'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { categories, defaultComments, defaultVideos } from '@/lib/default-data';
import { Comment, DemoUser, Video } from '@/lib/types';

const STORAGE_KEYS = {
  user: 'streamtube_user',
  videos: 'streamtube_videos',
  comments: 'streamtube_comments',
};

type AppContextValue = {
  categories: string[];
  videos: Video[];
  comments: Comment[];
  currentUser: DemoUser | null;
  login: (user: DemoUser) => void;
  logout: () => void;
  addVideo: (video: Omit<Video, 'id' | 'creatorSlug' | 'uploaded' | 'views'>) => string;
  addComment: (videoId: string, text: string) => void;
};

const AppContext = createContext<AppContextValue | null>(null);

function slugify(value: string) {
  return value.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [videos, setVideos] = useState<Video[]>(defaultVideos);
  const [comments, setComments] = useState<Comment[]>(defaultComments);
  const [currentUser, setCurrentUser] = useState<DemoUser | null>(null);

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem(STORAGE_KEYS.user);
      const storedVideos = localStorage.getItem(STORAGE_KEYS.videos);
      const storedComments = localStorage.getItem(STORAGE_KEYS.comments);
      if (storedUser) setCurrentUser(JSON.parse(storedUser));
      if (storedVideos) setVideos(JSON.parse(storedVideos));
      if (storedComments) setComments(JSON.parse(storedComments));
    } catch {}
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.videos, JSON.stringify(videos));
  }, [videos]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.comments, JSON.stringify(comments));
  }, [comments]);

  const value = useMemo<AppContextValue>(() => ({
    categories,
    videos,
    comments,
    currentUser,
    login: (user) => {
      setCurrentUser(user);
      localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(user));
    },
    logout: () => {
      setCurrentUser(null);
      localStorage.removeItem(STORAGE_KEYS.user);
    },
    addVideo: (video) => {
      const id = `${slugify(video.title)}-${Date.now()}`;
      const newVideo: Video = {
        ...video,
        id,
        creatorSlug: slugify(video.creatorName),
        uploaded: 'Just now',
        views: '0 views',
      };
      setVideos((prev) => [newVideo, ...prev]);
      return id;
    },
    addComment: (videoId, text) => {
      const name = currentUser?.name || 'Guest';
      const newComment: Comment = { id: `${Date.now()}`, videoId, user: name, text };
      setComments((prev) => [newComment, ...prev]);
    },
  }), [videos, comments, currentUser]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppStore() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppStore must be used inside AppProvider');
  return context;
}
