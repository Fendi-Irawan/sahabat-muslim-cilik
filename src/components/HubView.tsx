import { Award, Flame, ShieldCheck, Star, Users } from 'lucide-react';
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
  progress: string;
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
      bg: '#E7F3F0',
      border: '#A7DFD6',
      progress: `${profile.completedSurahs.length}/${QURAN_SURAHS.length} Surah`,
    },
    {
      id: 'kenal-huruf',
      title: 'Kenal Huruf',
      desc: '29 Hijaiyah & latihan menulis',
      emoji: '✍️',
      bg: '#FFF7E0',
      border: '#F7D774',
      progress: `${profile.completedHuruf.length}/${HIJAIYAH_LETTERS.length} Huruf`,
    },
    {
      id: 'tajwid-ceria',
      title: 'Tajwid Ceria',
      desc: '6 hukum tajwid & kuis seru',
      emoji: '📖',
      bg: '#EEF2FF',
      border: '#C7D2FE',
      progress: `${profile.completedTajwid.length}/${TAJWID_CHAPTERS.length} Bab`,
    },
  ];

  const ibadahModules: ModuleCardConfig[] = [
    {
      id: 'ayo-shalat',
      title: 'Ayo Shalat',
      desc: 'Gerakan & bacaan shalat lengkap',
      emoji: '🕌',
      bg: '#ECFDF5',
      border: '#A7F3D0',
      progress: `${profile.completedShalat.length}/${SHALAT_STEPS.length} Gerakan`,
    },
    {
      id: 'doa-harianku',
      title: 'Doa Harianku',
      desc: 'Doa harian Arab, Latin & audio',
      emoji: '🤲',
      bg: '#FEF3C7',
      border: '#FDE68A',
      progress: `${profile.completedDoa.length}/${DOA_LIST.length} Doa`,
    },
    {
      id: 'adabku',
      title: 'Adabku',
      desc: 'Skenario akhlak & adab sehari-hari',
      emoji: '💖',
      bg: '#FCE7F3',
      border: '#FBCFE8',
      progress: `${profile.completedAdab.length}/${ADAB_SCENARIOS.length} Misi`,
    },
  ];

  const kenalIslamModules: ModuleCardConfig[] = [
    {
      id: 'sirah-adventure',
      title: 'Sirah Adventure',
      desc: 'Kisah teladan Nabi Muhammad ﷺ',
      emoji: '🐪',
      bg: '#FFF1F2',
      border: '#FECDD3',
      progress: `${profile.completedSirah.length}/${SIRAH_STORIES.length} Kisah`,
    },
    {
      id: 'asmaul-husna',
      title: 'Asmaul Husna',
      desc: '99 Nama Allah & artinya',
      emoji: '✨',
      bg: '#F3E8FF',
      border: '#DDD6FE',
      progress: `${profile.completedAsmaul.length}/99 Nama`,
    },
    {
      id: 'kosakata-arab',
      title: 'Kosakata Arab',
      desc: 'Kata benda bergambar & kuis',
      emoji: '🍎',
      bg: '#E0F2FE',
      border: '#BAE6FD',
      progress: `${profile.completedKosakata.length}/${KOSAKATA_LIST.length} Kata`,
    },
  ];

  const pendingVoiceCount = profile.voiceSubmissions.filter((v) => v.status === 'pending').length;

  const renderSection = (title: string, badge: string, items: ModuleCardConfig[]) => (
    <section style={{ marginBottom: '22px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
        <h2 style={{ margin: 0, fontSize: '16px', fontWeight: 800, color: 'var(--ink)' }}>{title}</h2>
        <span
          style={{
            fontSize: '11px',
            fontWeight: 700,
            color: 'var(--teal)',
            background: 'var(--mint)',
            padding: '3px 10px',
            borderRadius: '999px',
          }}
        >
          {badge}
        </span>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '10px' }}>
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => {
              playTapSound();
              onOpenModule(item.id);
            }}
            style={{
              textAlign: 'left',
              background: item.bg,
              border: `2px solid ${item.border}`,
              borderRadius: '18px',
              padding: '14px',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '8px',
              transition: 'transform 0.12s ease',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <span style={{ fontSize: '30px', lineHeight: 1 }}>{item.emoji}</span>
              <span
                style={{
                  fontSize: '10px',
                  fontWeight: 700,
                  background: 'rgba(255,255,255,0.85)',
                  color: 'var(--ink)',
                  padding: '3px 8px',
                  borderRadius: '999px',
                }}
              >
                {item.progress}
              </span>
            </div>
            <div>
              <div style={{ fontWeight: 800, fontSize: '14px', color: 'var(--ink)', marginBottom: '2px' }}>
                {item.title}
              </div>
              <div style={{ fontSize: '11.5px', color: 'var(--muted)', lineHeight: 1.35 }}>
                {item.desc}
              </div>
            </div>
          </button>
        ))}
      </div>
    </section>
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
      {/* Hero Top Bar */}
      <div
        style={{
          background: 'linear-gradient(145deg, var(--teal) 0%, var(--tealtua) 100%)',
          color: 'white',
          padding: '18px 18px 22px',
          borderBottomLeftRadius: '26px',
          borderBottomRightRadius: '26px',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span
              style={{
                background: 'var(--emas)',
                color: 'var(--ink)',
                fontWeight: 800,
                fontSize: '11px',
                padding: '3px 9px',
                borderRadius: '999px',
              }}
            >
              SAHABAT MUSLIM CILIK
            </span>
          </div>
          <button
            onClick={() => {
              playTapSound();
              onOpenProfileModal();
            }}
            style={{
              background: 'rgba(255,255,255,0.16)',
              border: '1px solid rgba(255,255,255,0.28)',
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
              style={{
                width: '54px',
                height: '54px',
                borderRadius: '18px',
                background: 'rgba(255,255,255,0.2)',
                border: '2px solid rgba(255,255,255,0.45)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '30px',
                cursor: 'pointer',
              }}
            >
              {profile.avatar}
            </div>
            <div>
              <div style={{ fontSize: '12px', opacity: 0.9 }}>Assalamu&apos;alaikum,</div>
              <div style={{ fontSize: '20px', fontWeight: 800, lineHeight: 1.2 }}>
                {profile.name} <span style={{ fontSize: '13px', fontWeight: 500, opacity: 0.85 }}>({profile.age} th)</span>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '6px' }}>
            <div
              style={{
                background: 'rgba(255, 201, 60, 0.22)',
                border: '1.5px solid var(--emas)',
                borderRadius: '14px',
                padding: '6px 10px',
                textAlign: 'center',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontWeight: 800, fontSize: '14px', color: '#FFE699' }}>
                <Star size={14} fill="#FFC93C" color="#FFC93C" /> {profile.stars}
              </div>
              <div style={{ fontSize: '10px', opacity: 0.85 }}>Bintang</div>
            </div>
            <div
              style={{
                background: 'rgba(255,255,255,0.14)',
                border: '1.5px solid rgba(255,255,255,0.25)',
                borderRadius: '14px',
                padding: '6px 10px',
                textAlign: 'center',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '3px', fontWeight: 800, fontSize: '14px' }}>
                <Flame size={14} color="#FFC93C" /> {profile.streak}
              </div>
              <div style={{ fontSize: '10px', opacity: 0.85 }}>Hari</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main style={{ padding: '18px 16px 24px', flex: 1 }}>
        {/* Quick Parent & Certificate Actions */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '20px' }}>
          <button
            onClick={() => {
              playTapSound();
              onOpenCertificate();
            }}
            className="btn-3d btn-gold"
            style={{ padding: '11px 12px', fontSize: '13px', borderRadius: '14px' }}
          >
            <Award size={17} /> Sertifikat Anak
          </button>
          <button
            onClick={() => {
              playTapSound();
              onOpenParent();
            }}
            className="btn-3d btn-mint"
            style={{ padding: '11px 12px', fontSize: '13px', borderRadius: '14px', position: 'relative' }}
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

        {renderSection("Belajar Al-Qur'an", '3 Aplikasi', quranModules)}
        {renderSection('Ibadah & Adab', '3 Aplikasi', ibadahModules)}
        {renderSection('Kenal Islam', '3 Aplikasi', kenalIslamModules)}

        <footer
          style={{
            marginTop: '10px',
            padding: '12px 14px',
            borderRadius: '16px',
            background: 'var(--mint-soft)',
            border: '1.5px solid var(--line)',
            fontSize: '11.5px',
            color: 'var(--muted)',
            textAlign: 'center',
            lineHeight: 1.5,
          }}
        >
          <strong>Alat Bantu Belajar Interaktif</strong> — Dirancang untuk mendampingi anak mengenal Al-Qur&apos;an, ibadah, dan akhlak mulia bersama Ayah & Bunda. Tanpa iklan.
        </footer>
      </main>
    </div>
  );
}
