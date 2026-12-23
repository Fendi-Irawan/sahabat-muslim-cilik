export type ModuleId =
  | 'taman-hafalan'
  | 'kenal-huruf'
  | 'tajwid-ceria'
  | 'ayo-shalat'
  | 'doa-harianku'
  | 'adabku'
  | 'sirah-adventure'
  | 'asmaul-husna'
  | 'kosakata-arab';

export type ViewState =
  | { type: 'hub' }
  | { type: 'module'; moduleId: ModuleId }
  | { type: 'certificate' }
  | { type: 'parent' };

export interface VoiceSubmission {
  id: string;
  surahName: string;
  ayatLabel: string;
  audioDataUrl: string;
  durationSec: number;
  createdAt: string;
  status: 'pending' | 'lancar' | 'ulang';
}

export interface ChildProfile {
  id: string;
  name: string;
  age: number;
  avatar: string;
  stars: number;
  streak: number;
  lastActiveDate: string;
  completedSurahs: string[];
  completedHuruf: string[];
  completedDoa: string[];
  completedShalat: string[];
  completedTajwid: string[];
  completedAdab: string[];
  completedSirah: string[];
  completedKosakata: string[];
  completedAsmaul: number[];
  murojaahDates: string[];
  voiceSubmissions: VoiceSubmission[];
}

export interface AppStorage {
  activeProfileId: string;
  profiles: ChildProfile[];
}
