import { Printer, Award } from 'lucide-react';
import type { ChildProfile } from '../types';
import { ModuleHeader } from './ModuleHeader';
import { playTapSound } from '../utils/audio';

interface CertificateViewProps {
  profile: ChildProfile;
  onBack: () => void;
}

export function CertificateView({ profile, onBack }: CertificateViewProps) {
  const dateFormatted = new Date().toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const totalCompleted =
    profile.completedSurahs.length +
    profile.completedHuruf.length +
    profile.completedDoa.length +
    profile.completedShalat.length +
    profile.completedTajwid.length +
    profile.completedAdab.length +
    profile.completedSirah.length +
    profile.completedKosakata.length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
      <ModuleHeader
        title="Sertifikat Latihan"
        subtitle="Penghargaan semangat belajar anak"
        stars={profile.stars}
        onBack={onBack}
      />

      <div style={{ padding: '18px', flex: 1 }}>
        <div
          className="certificate-paper animate-pop"
          style={{
            background: 'linear-gradient(180deg, #FFFFFF 0%, #F5FBF9 100%)',
            border: '6px double var(--teal)',
            borderRadius: '20px',
            padding: '24px 18px',
            textAlign: 'center',
            boxShadow: '0 12px 32px rgba(4, 90, 84, 0.12)',
            position: 'relative',
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              background: 'var(--emas)',
              color: 'var(--ink)',
              padding: '5px 14px',
              borderRadius: '999px',
              fontWeight: 800,
              fontSize: '11px',
              marginBottom: '12px',
            }}
          >
            <Award size={14} /> SAHABAT MUSLIM CILIK
          </div>

          <h2 style={{ margin: '0 0 4px', fontSize: '22px', fontWeight: 800, color: 'var(--tealtua)' }}>
            SERTIFIKAT PENGHARGAAN
          </h2>
          <p style={{ margin: '0 0 16px', fontSize: '12.5px', color: 'var(--muted)' }}>
            Diberikan kepada ananda tercinta:
          </p>

          <div style={{ fontSize: '42px', lineHeight: 1, marginBottom: '6px' }}>{profile.avatar}</div>
          <div
            style={{
              fontSize: '26px',
              fontWeight: 800,
              color: 'var(--teal)',
              borderBottom: '2px dashed var(--line)',
              display: 'inline-block',
              padding: '0 18px 6px',
              marginBottom: '12px',
            }}
          >
            {profile.name}
          </div>

          <p style={{ margin: '0 0 16px', fontSize: '13px', color: 'var(--ink)', lineHeight: 1.55 }}>
            Atas semangat dan ketekunannya dalam belajar Al-Qur&apos;an, Ibadah, dan Akhlak Mulia dengan perolehan{' '}
            <strong>{profile.stars} Bintang</strong> serta <strong>{totalCompleted} Pencapaian Belajar</strong>.
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '8px',
              marginBottom: '18px',
            }}
          >
            <div style={{ background: 'var(--mint)', padding: '8px', borderRadius: '12px' }}>
              <div style={{ fontWeight: 800, fontSize: '16px', color: 'var(--tealtua)' }}>{profile.completedSurahs.length}</div>
              <div style={{ fontSize: '10.5px', color: 'var(--muted)' }}>Surah</div>
            </div>
            <div style={{ background: 'var(--mint)', padding: '8px', borderRadius: '12px' }}>
              <div style={{ fontWeight: 800, fontSize: '16px', color: 'var(--tealtua)' }}>{profile.completedHuruf.length}</div>
              <div style={{ fontSize: '10.5px', color: 'var(--muted)' }}>Hijaiyah</div>
            </div>
            <div style={{ background: 'var(--mint)', padding: '8px', borderRadius: '12px' }}>
              <div style={{ fontWeight: 800, fontSize: '16px', color: 'var(--tealtua)' }}>{profile.completedDoa.length}</div>
              <div style={{ fontSize: '10.5px', color: 'var(--muted)' }}>Doa Harian</div>
            </div>
          </div>

          <div style={{ fontSize: '12px', color: 'var(--muted)' }}>
            Diterbitkan pada {dateFormatted}
          </div>
          <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--tealtua)', marginTop: '4px' }}>
            Semoga menjadi anak shalih &amp; shalihah, kebanggaan Ayah dan Bunda 🤲
          </div>
        </div>

        <button
          onClick={() => {
            playTapSound();
            window.print();
          }}
          className="btn-3d btn-teal no-print"
          style={{ width: '100%', padding: '14px', marginTop: '16px', fontSize: '15px' }}
        >
          <Printer size={18} /> Cetak / Simpan PDF Sertifikat
        </button>
      </div>
    </div>
  );
}
