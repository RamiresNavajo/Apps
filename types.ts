export enum ContentType {
  POEM = 'POEM',
  STORY = 'STORY',
  HAIKU = 'HAIKU'
}

export enum Mood {
  SAUDADE = 'Saudade',
  PASSION = 'Paixão',
  MELANCHOLY = 'Melancolia',
  HOPE = 'Esperança',
  OCEAN = 'Mar Profundo',
  DREAM = 'Sonho Etéreo'
}

export interface GeneratedContent {
  id: string;
  title: string;
  body: string;
  mood: Mood;
  type: ContentType;
  date: string;
}

export interface NavigationItem {
  label: string;
  id: string;
}