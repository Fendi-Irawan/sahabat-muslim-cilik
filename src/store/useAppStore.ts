import { useState, useEffect, useCallback } from 'react';
import type { AppStorage, ChildProfile, VoiceSubmission } from '../types';

const STORAGE_KEY = 'sahabat_muslim_cilik_v1';

const todayStr = () => new Date().toISOString().slice(0, 10);

export const AVATAR_OPTIONS = ['🧕', '👦🏽', '👧🏽', '🦁', '🐱', '🐰', '🐼', '🌟'];

function createDefaultProfile(name = 'Aisyah', age = 6, avatar = '🧕'): ChildProfile {
  return {
    id: `child_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    name,
    age,
    avatar,
    stars: 12,
    streak: 1,
    lastActiveDate: todayStr(),
    completedSurahs: [],
    completedHuruf: [],
    completedDoa: [],
    completedShalat: [],
    completedTajwid: [],
    completedAdab: [],
    completedSirah: [],
    completedKosakata: [],
    completedAsmaul: [],
    murojaahDates: [todayStr()],
    voiceSubmissions: [],
  };
}

function loadInitialState(): AppStorage {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as AppStorage;
      if (parsed.profiles && parsed.profiles.length > 0) {
        return parsed;
      }
    }
  } catch {
    // Fallback to default
  }
  const initial = createDefaultProfile('Aisyah', 6, '🧕');
  return {
    activeProfileId: initial.id,
    profiles: [initial],
  };
}

export function useAppStore() {
  const [storage, setStorage] = useState<AppStorage>(loadInitialState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(storage));
    } catch {
      // Ignore quota errors
    }
  }, [storage]);

  const activeProfile =
    storage.profiles.find((p) => p.id === storage.activeProfileId) ?? storage.profiles[0];

  const updateActiveProfile = useCallback((updater: (profile: ChildProfile) => ChildProfile) => {
    setStorage((prev) => ({
      ...prev,
      profiles: prev.profiles.map((p) => {
        if (p.id !== prev.activeProfileId) return p;
        const today = todayStr();
        const updated = updater(p);
        let streak = updated.streak;
        if (updated.lastActiveDate !== today) {
          const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
          streak = updated.lastActiveDate === yesterday ? updated.streak + 1 : 1;
        }
        return {
          ...updated,
          lastActiveDate: today,
          streak,
        };
      }),
    }));
  }, []);

  const switchProfile = useCallback((profileId: string) => {
    setStorage((prev) => ({ ...prev, activeProfileId: profileId }));
  }, []);

  const addProfile = useCallback((name: string, age: number, avatar: string) => {
    setStorage((prev) => {
      if (prev.profiles.length >= 5) return prev;
      const newProfile = createDefaultProfile(name.trim() || 'Adik', age, avatar);
      return {
        activeProfileId: newProfile.id,
        profiles: [...prev.profiles, newProfile],
      };
    });
  }, []);

  const deleteProfile = useCallback((profileId: string) => {
    setStorage((prev) => {
      if (prev.profiles.length <= 1) return prev;
      const remaining = prev.profiles.filter((p) => p.id !== profileId);
      return {
        activeProfileId:
          prev.activeProfileId === profileId ? remaining[0].id : prev.activeProfileId,
        profiles: remaining,
      };
    });
  }, []);

  const addStars = useCallback(
    (amount: number) => {
      updateActiveProfile((p) => ({ ...p, stars: p.stars + amount }));
    },
    [updateActiveProfile]
  );

  const markItemCompleted = useCallback(
    (
      field:
        | 'completedSurahs'
        | 'completedHuruf'
        | 'completedDoa'
        | 'completedShalat'
        | 'completedTajwid'
        | 'completedAdab'
        | 'completedSirah'
        | 'completedKosakata',
      itemId: string,
      starReward = 3
    ) => {
      updateActiveProfile((p) => {
        if (p[field].includes(itemId)) return p;
        return {
          ...p,
          stars: p.stars + starReward,
          [field]: [...p[field], itemId],
        };
      });
    },
    [updateActiveProfile]
  );

  const markAsmaulCompleted = useCallback(
    (num: number, starReward = 1) => {
      updateActiveProfile((p) => {
        if (p.completedAsmaul.includes(num)) return p;
        return {
          ...p,
          stars: p.stars + starReward,
          completedAsmaul: [...p.completedAsmaul, num],
        };
      });
    },
    [updateActiveProfile]
  );

  const toggleMurojaahToday = useCallback(() => {
    const today = todayStr();
    updateActiveProfile((p) => {
      const exists = p.murojaahDates.includes(today);
      return {
        ...p,
        stars: exists ? p.stars : p.stars + 5,
        murojaahDates: exists ? p.murojaahDates : [...p.murojaahDates, today],
      };
    });
  }, [updateActiveProfile]);

  const addVoiceSubmission = useCallback(
    (submission: Omit<VoiceSubmission, 'id' | 'createdAt' | 'status'>) => {
      updateActiveProfile((p) => ({
        ...p,
        stars: p.stars + 5,
        voiceSubmissions: [
          {
            ...submission,
            id: `voice_${Date.now()}`,
            createdAt: new Date().toISOString(),
            status: 'pending',
          },
          ...p.voiceSubmissions.slice(0, 9),
        ],
      }));
    },
    [updateActiveProfile]
  );

  const updateVoiceStatus = useCallback(
    (submissionId: string, status: 'lancar' | 'ulang') => {
      updateActiveProfile((p) => ({
        ...p,
        stars: status === 'lancar' ? p.stars + 5 : p.stars,
        voiceSubmissions: p.voiceSubmissions.map((v) =>
          v.id === submissionId ? { ...v, status } : v
        ),
      }));
    },
    [updateActiveProfile]
  );

  return {
    profiles: storage.profiles,
    activeProfile,
    switchProfile,
    addProfile,
    deleteProfile,
    addStars,
    markItemCompleted,
    markAsmaulCompleted,
    toggleMurojaahToday,
    addVoiceSubmission,
    updateVoiceStatus,
  };
}
