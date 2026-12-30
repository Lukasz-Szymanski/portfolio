import type { ui, defaultLang } from '../i18n/ui';

export type TranslationKey = keyof (typeof ui)[typeof defaultLang];

export interface WorkItem {
  id: string;
  kind: 'scoring' | 'video';
  titleKey: TranslationKey;
  creditKey: TranslationKey;
  hasDirectorPrefix?: boolean;
  descKey: TranslationKey;
  genreKey: TranslationKey;
  year: string;
  url: string;
  featuredOnHome?: boolean;
  homeSpan?: string;
  videoSpan?: string;
}

export const works: WorkItem[] = [
  {
    id: 'dqFi5vlX7Mk',
    kind: 'scoring',
    titleKey: 'soundtrack.1.title',
    creditKey: 'soundtrack.1.director',
    hasDirectorPrefix: true,
    descKey: 'soundtrack.1.desc',
    genreKey: 'soundtrack.1.genre',
    year: '2025',
    url: 'https://www.youtube.com/watch?v=dqFi5vlX7Mk',
    featuredOnHome: true,
  },
  {
    id: 'd58dRJi16_o',
    kind: 'scoring',
    titleKey: 'soundtrack.2.title',
    creditKey: 'soundtrack.2.director',
    hasDirectorPrefix: true,
    descKey: 'soundtrack.2.desc',
    genreKey: 'soundtrack.2.genre',
    year: '2023',
    url: 'https://www.youtube.com/watch?v=d58dRJi16_o',
    featuredOnHome: true,
    homeSpan: 'lg:col-span-5',
  },
  {
    id: 'f6yXdA5Xlso',
    kind: 'video',
    titleKey: 'video.1.title',
    creditKey: 'video.1.author',
    descKey: 'video.1.desc',
    genreKey: 'video.1.genre',
    year: '2023',
    url: 'https://youtu.be/f6yXdA5Xlso',
    featuredOnHome: true,
    homeSpan: 'lg:col-span-7',
    videoSpan: 'lg:col-span-7',
  },
  {
    id: 'Fae3sNg-h4s',
    kind: 'video',
    titleKey: 'video.2.title',
    creditKey: 'video.2.author',
    descKey: 'video.2.desc',
    genreKey: 'video.2.genre',
    year: '2024',
    url: 'https://youtu.be/Fae3sNg-h4s',
    videoSpan: 'lg:col-span-5',
  },
];

export const soundtracks = works.filter((item) => item.kind === 'scoring');
export const videos = works.filter((item) => item.kind === 'video');
