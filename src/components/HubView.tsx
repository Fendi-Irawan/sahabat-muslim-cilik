import { Award, Flame, ShieldCheck, Sparkles, Star, Users } from 'lucide-react';
import type { ChildProfile, ModuleId } from '../types';
import { QURAN_SURAHS } from '../data/quran';
import { HIJAIYAH_LETTERS } from '../data/hijaiyah';
import { DOA_LIST } from '../data/doa';
import { SHALAT_STEPS } from '../data/shalat';
import { TAJWID_CHAPTERS } from '../data/tajwid';
import { ADAB_SCENARIOS } from '../data/adab';
import { SIRAH_STORIES } from '../data/sirah';
import { KOSAKATA_LIST } from '../data/kosakata';
import { playTapSound } from '../utils/audio';

interface HubViewProps {
  profile: ChildProfile;
  onOpenModule: (moduleId: ModuleId) => void;
  onOpenProfileModal: () => void;
  onOpenCertificate: () => void;
  onOpenParent: () => void;
}

interface ModuleCardConfig {
  id: ModuleId;
  title: string;
  desc: string;
  emoji: string;
  bg: string;
  border: string;
  accent: string;
  done: number;
  total: number;
  unit: string;
}

export function HubView({
  profile,
  onOpenModule,
  onOpenProfileModal,
  onOpenCertificate,
  onOpenParent,
}: HubViewProps) {
  const quranModules: ModuleCardConfig[] = [
    {
      id: 'taman-hafalan',
      title: 'Taman Hafalan',
      desc: 'Susun ayat, murojaah & setor suara',
      emoji: '🌿',
      bg: 'linear-gradient(145deg, #ECFDF7 0%, #D9F5EC 100%)',
      border: '#8FD9C9',
      accent: '#087F78',
      done: profile.completedSurahs.length,
      total: QURAN_SURAHS.length,
      unit: 'Surah',
    },
    {
      id: 'kenal-huruf',
      title: 'Kenal Huruf',
      desc: '29 Hijaiyah & latihan menulis',
      emoji: '✍️',
      bg: 'linear-gradient(145deg, #FFFBEB 0%, #FEF0B8 100%)',
      border: '#F7D05E',
      accent: '#D97706',
      done: profile.completedHuruf.length,
      total: HIJAIYAH_LETTERS.length,
      unit: 'Huruf',
    },
    {
      id: 'tajwid-ceria',
      title: 'Tajwid Ceria',
      desc: '6 hukum tajwid & kuis seru',
      emoji: '📖',
      bg: 'linear-gradient(145deg, #F0F4FF 0%, #DCE5FF 100%)',
      border: '#A9BFFB',
      accent: '#4F46E5',
      done: profile.completedTajwid.length,
      total: TAJWID_CHAPTERS.length,
      unit: 'Bab',
    },
  ];

  const ibadahModules: ModuleCardConfig[] = [
    {
      id: 'ayo-shalat',
      title: 'Ayo Shalat',
      desc: 'Gerakan & bacaan shalat lengkap',
      emoji: '🕌',
      bg: 'linear-gradient(145deg, #ECFDF5 0%, #CEF8E5 100%)',
      border: '#86E5BE',
      accent: '#059669',
      done: profile.completedShalat.length,
      total: SHALAT_STEPS.length,
      unit: 'Gerakan',
    },
    {
      id: 'doa-harianku',
      title: 'Doa Harianku',
      desc: 'Doa harian Arab, Latin & audio',
      emoji: '🤲',
      bg: 'linear-gradient(145deg, #FFF7ED 0%, #FDE4BE 100%)',
      border: '#F8C471',
      accent: '#EA580C',
      done: profile.completedDoa.length,
      total: DOA_LIST.length,
      unit: 'Doa',
    },
    {
      id: 'adabku',
      title: 'Adabku',
      desc: 'Skenario akhlak & adab sehari-hari',
      emoji: '💖',
      bg: 'linear-gradient(145deg, #FDF2F8 0%, #FBD6EA 100%)',
      border: '#F5A6D1',
      accent: '#DB2777',
      done: profile.completedAdab.length,
      total: ADAB_SCENARIOS.length,
      unit: 'Misi',
    },
  ];

  const kenalIslamModules: ModuleCardConfig[] = [
    {
      id: 'sirah-adventure',
      title: 'Sirah Adventure',
      desc: 'Kisah teladan Nabi Muhammad ﷺ',
      emoji: '🐪',
      bg: 'linear-gradient(145deg, #FFF1F2 0%, #FFD6DC 100%)',
      border: '#FBA4B2',
      accent: '#E11D48',
      done: profile.completedSirah.length,
      total: SIRAH_STORIES.length,
      unit: 'Kisah',
    },
    {
      id: 'asmaul-husna',
      title: 'Asmaul Husna',
      desc: '99 Nama Allah & artinya',
      emoji: '✨',
      bg: 'linear-gradient(145deg, #F5F3FF 0%, #E4DBFF 100%)',
      border: '#C4B5FD',
      accent: '#7C3AED',
      done: profile.completedAsmaul.length,
      total: 99,
      unit: 'Nama',
    },
    {
      id: 'kosakata-arab',
      title: 'Kosakata Arab',
      desc: 'Kata benda bergambar & kuis',
      emoji: '🍎',
      bg: 'linear-gradient(145deg, #F0F9FF 0%, #D1EEFF 100%)',
      border: '#93D5FB',
      accent: '#0284C7',
      done: profile.completedKosakata.length,
      total: KOSAKATA_LIST.length,
      unit: 'Kata',
    },
  ];

  const pendingVoiceCount = profile.voiceSubmissions.filter((v) => v.status === 'pending').length;

  const renderSection = (title: string, badge: string, emoji: string, items: ModuleCardConfig[]) => (
    <section style={{ marginBottom: '22px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
        <h2 style={{ margin: 0, fontSize: '16px', fontWeight: 800, color: 'var(--ink)', display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span>{emoji}</span> {title}
        </h2>
        <span
          style={{
            fontSize: '11px',
            fontWeight: 700,
            color: 'var(--teal)',
            background: 'var(--mint)',
            border: '1.5px solid var(--line)',
            padding: '3px 10px',
            borderRadius: '999px',
          }}
        >
          {badge}
        </span>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '11px' }}>
        {items.map((item) => {
          const pct = item.total > 0 ? Math.min(100, Math.round((item.done / item.total) * 100)) : 0;
          return (
            <button
              key={item.id}
              className="module-card"
              onClick={() => {
                playTapSound();
                onOpenModule(item.id);
              }}
              style={{
                textAlign: 'left',
                background: item.bg,
                border: `2px solid ${item.border}`,
                borderRadius: '20px',
                padding: '14px',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '8px',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <span
                  className="module-emoji"
                  style={{
                    fontSize: '30px',
                    lineHeight: 1,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '46px',
                    height: '46px',
                    borderRadius: '14px',
                    background: 'rgba(255,255,255,0.78)',
                    boxShadow: '0 3px 8px rgba(0,0,0,0.06)',
                  }}
                >
                  {item.emoji}
                </span>
                <span
                  style={{
                    fontSize: '10px',
                    fontWeight: 800,
                    background: 'rgba(255,255,255,0.9)',
                    color: item.accent,
                    padding: '3px 8px',
                    borderRadius: '999px',
                    border: `1px solid ${item.border}`,
                  }}
                >
                  {item.done}/{item.total} {item.unit}
                </span>
              </div>
              <div>
                <div style={{ fontWeight: 800, fontSize: '14px', color: 'var(--ink)', marginBottom: '2px' }}>
                  {item.title}
                </div>
                <div style={{ fontSize: '11.5px', color: 'var(--muted)', lineHeight: 1.35, marginBottom: '8px' }}>
                  {item.desc}
                </div>
                {/* Playful progress bar */}
                <div
                  style={{
                    height: '6px',
                    borderRadius: '999px',
                    background: 'rgba(255,255,255,0.75)',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      height: '100%',
                      width: `${pct}%`,
                      minWidth: pct > 0 ? '8px' : '0',
                      background: item.accent,
                      borderRadius: '999px',
                      transition: 'width 0.35s ease',
                    }}
                  />
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
      {/* Cute Animated Islamic Hero Banner */}
      <div
        style={{
          background: 'linear-gradient(145deg, #0A968E 0%, var(--teal) 52%, var(--tealtua) 100%)',
          color: 'white',
          padding: '18px 18px 26px',
          borderBottomLeftRadius: '28px',
          borderBottomRightRadius: '28px',
          position: 'relative',
          overflow: 'hidden',
          boxShadow: '0 8px 24px rgba(4, 90, 84, 0.2)',
        }}
      >
        {/* Subtle twinkling hero stars */}
        <span className="bg-twinkle" style={{ top: '14%', left: '52%', fontSize: '12px', color: '#FFE699' }}>✦</span>
        <span className="bg-twinkle" style={{ top: '52%', left: '46%', fontSize: '10px', color: '#FFFFFF', animationDelay: '1.1s' }}>✧</span>
        <span className="bg-twinkle" style={{ top: '36%', right: '34%', fontSize: '14px', color: '#FFC93C', animationDelay: '0.6s' }}>★</span>

        {/* Swaying little lanterns inside hero */}
        <div className="hero-lantern l1">
          <div style={{ width: '1.5px', height: '16px', background: '#FFE699', margin: '0 auto', opacity: 0.8 }} />
          <svg viewBox="0 0 28 40" width="20" height="28" fill="none">
            <path d="M8 8h12l3 10-3 14H8L5 18l3-10z" fill="#FFC93C" opacity="0.9" />
            <path d="M10 13h8l2 5-2 9h-8l-2-9 2-5z" fill="#FFF7D6" opacity="0.85" />
            <path d="M9 8h10l-1-4h-8l-1 4z" fill="#045A54" />
          </svg>
        </div>
        <div className="hero-lantern l2">
          <div style={{ width: '1.5px', height: '8px', background: '#FFE699', margin: '0 auto', opacity: 0.8 }} />
          <svg viewBox="0 0 28 40" width="16" height="22" fill="none">
            <path d="M8 8h12l3 10-3 14H8L5 18l3-10z" fill="#FFD866" opacity="0.88" />
            <path d="M10 13h8l2 5-2 9h-8l-2-9 2-5z" fill="#FFFFFF" opacity="0.82" />
            <path d="M9 8h10l-1-4h-8l-1 4z" fill="#045A54" />
          </svg>
        </div>

        {/* Soft mosque dome silhouette inside bottom of hero */}
        <svg
          viewBox="0 0 500 50"
          preserveAspectRatio="none"
          style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', height: '38px', opacity: 0.14, pointerEvents: 'none' }}
        >
          <path
            d="M0 50V36h40c8-16 26-26 48-26s40 10 48 26h28V20h5l3-14 3 14h5v16h34c10-18 30-28 54-28s44 10 54 28h36V22c0-10 9-18 20-18s20 8 20 18v14h32c8-14 22-22 38-22s30 8 38 22h32v14H0z"
            fill="#FFFFFF"
          />
        </svg>

        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
            <span
              style={{
                background: 'var(--emas)',
                color: 'var(--ink)',
                fontWeight: 800,
                fontSize: '11px',
                padding: '4px 10px',
                borderRadius: '999px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                boxShadow: '0 2px 0 rgba(0,0,0,0.12)',
              }}
            >
              🌙 SAHABAT MUSLIM CILIK
            </span>
            <button
              onClick={() => {
                playTapSound();
                onOpenProfileModal();
              }}
              style={{
                background: 'rgba(255,255,255,0.18)',
                border: '1.5px solid rgba(255,255,255,0.34)',
                color: 'white',
                borderRadius: '999px',
                padding: '5px 11px',
                fontSize: '12px',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                fontFamily: 'Lexend, sans-serif',
              }}
            >
              <Users size={14} /> Ganti Profil
            </button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div
                onClick={onOpenProfileModal}
                className="animate-float"
                style={{
                  width: '58px',
                  height: '58px',
                  borderRadius: '20px',
                  background: 'rgba(255,255,255,0.22)',
                  border: '2.5px solid rgba(255,255,255,0.55)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '32px',
                  cursor: 'pointer',
                  boxShadow: '0 6px 14px rgba(0,0,0,0.12)',
                }}
              >
                {profile.avatar}
              </div>
              <div>
                <div style={{ fontSize: '12px', opacity: 0.92 }}>Assalamu&apos;alaikum,</div>
                <div style={{ fontSize: '21px', fontWeight: 800, lineHeight: 1.2 }}>
                  {profile.name}{' '}
                  <span style={{ fontSize: '13px', fontWeight: 500, opacity: 0.88 }}>({profile.age} th)</span>
                </div>
                <div
                  style={{
                    marginTop: '4px',
                    fontSize: '11px',
                    color: '#FFE699',
                    fontWeight: 600,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                  }}
                >
                  <Sparkles size={12} /> Ayo kumpulkan bintang hari ini!
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '6px' }}>
              <div
                style={{
                  background: 'rgba(255, 201, 60, 0.25)',
                  border: '1.5px solid var(--emas)',
                  borderRadius: '14px',
                  padding: '6px 10px',
                  textAlign: 'center',
                  backdropFilter: 'blur(4px)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontWeight: 800, fontSize: '14px', color: '#FFE699' }}>
                  <Star size={14} fill="#FFC93C" color="#FFC93C" /> {profile.stars}
                </div>
                <div style={{ fontSize: '10px', opacity: 0.9 }}>Bintang</div>
              </div>
              <div
                style={{
                  background: 'rgba(255,255,255,0.16)',
                  border: '1.5px solid rgba(255,255,255,0.28)',
                  borderRadius: '14px',
                  padding: '6px 10px',
                  textAlign: 'center',
                  backdropFilter: 'blur(4px)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '3px', fontWeight: 800, fontSize: '14px' }}>
                  <Flame size={14} color="#FFC93C" /> {profile.streak}
                </div>
                <div style={{ fontSize: '10px', opacity: 0.9 }}>Hari</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main style={{ padding: '18px 16px 26px', flex: 1 }}>
        {/* Quick Parent & Certificate Actions */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '20px' }}>
          <button
            onClick={() => {
              playTapSound();
              onOpenCertificate();
            }}
            className="btn-3d btn-gold"
            style={{ padding: '12px', fontSize: '13px', borderRadius: '16px' }}
          >
            <Award size={17} /> Sertifikat Anak
          </button>
          <button
            onClick={() => {
              playTapSound();
              onOpenParent();
            }}
            className="btn-3d btn-mint"
            style={{ padding: '12px', fontSize: '13px', borderRadius: '16px', position: 'relative' }}
          >
            <ShieldCheck size={17} /> Mode Orang Tua
            {pendingVoiceCount > 0 && (
              <span
                style={{
                  position: 'absolute',
                  top: '-6px',
                  right: '-4px',
                  background: 'var(--merah)',
                  color: 'white',
                  fontSize: '10px',
                  fontWeight: 800,
                  borderRadius: '999px',
                  padding: '2px 7px',
                }}
              >
                {pendingVoiceCount} Setoran
              </span>
            )}
          </button>
        </div>

        {renderSection("Belajar Al-Qur'an", '3 Aplikasi', '🌙', quranModules)}
        {renderSection('Ibadah & Adab', '3 Aplikasi', '🕌', ibadahModules)}
        {renderSection('Kenal Islam', '3 Aplikasi', '⭐', kenalIslamModules)}

        <footer
          style={{
            marginTop: '10px',
            padding: '12px 14px',
            borderRadius: '16px',
            background: 'rgba(231, 243, 240, 0.85)',
            border: '1.5px solid var(--line)',
            fontSize: '11.5px',
            color: 'var(--muted)',
            textAlign: 'center',
            lineHeight: 1.5,
          }}
        >
          <strong>Alat Bantu Belajar Interaktif</strong> — Dirancang untuk mendampingi anak mengenal Al-Qur&apos;an, ibadah, dan akhlak mulia bersama Ayah &amp; Bunda. Tanpa iklan.
        </footer>
      </main>
    </div>
  );
}
