import { CheckCircle2, RotateCcw, Mic } from 'lucide-react';
import type { ChildProfile } from '../types';
import { ModuleHeader } from './ModuleHeader';
import { playSuccessSound, playTapSound } from '../utils/audio';

interface ParentViewProps {
  profile: ChildProfile;
  onBack: () => void;
  onUpdateVoiceStatus: (id: string, status: 'lancar' | 'ulang') => void;
}

export function ParentView({ profile, onBack, onUpdateVoiceStatus }: ParentViewProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
      <ModuleHeader
        title="Mode Orang Tua"
        subtitle={`Laporan belajar & setoran ${profile.name}`}
        stars={profile.stars}
        onBack={onBack}
      />

      <div style={{ padding: '16px', flex: 1 }}>
        {/* Summary Grid */}
        <div className="card-soft" style={{ padding: '16px', marginBottom: '16px' }}>
          <h3 style={{ margin: '0 0 10px', fontSize: '15px', fontWeight: 800 }}>Ringkasan Progres {profile.name}</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
            {[
              { label: 'Surah', val: profile.completedSurahs.length },
              { label: 'Hijaiyah', val: profile.completedHuruf.length },
              { label: 'Tajwid', val: profile.completedTajwid.length },
              { label: 'Shalat', val: profile.completedShalat.length },
              { label: 'Doa', val: profile.completedDoa.length },
              { label: 'Adab & Sirah', val: profile.completedAdab.length + profile.completedSirah.length },
            ].map((stat) => (
              <div
                key={stat.label}
                style={{
                  background: 'var(--mint-soft)',
                  border: '1.5px solid var(--line)',
                  borderRadius: '12px',
                  padding: '10px 8px',
                  textAlign: 'center',
                }}
              >
                <div style={{ fontSize: '18px', fontWeight: 800, color: 'var(--teal)' }}>{stat.val}</div>
                <div style={{ fontSize: '11px', color: 'var(--muted)', fontWeight: 600 }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Voice Submissions */}
        <div className="card-soft" style={{ padding: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
            <Mic size={18} color="var(--teal)" />
            <h3 style={{ margin: 0, fontSize: '15px', fontWeight: 800 }}>Setoran Hafalan Anak</h3>
          </div>

          {profile.voiceSubmissions.length === 0 ? (
            <div style={{ fontSize: '13px', color: 'var(--muted)', padding: '12px', background: 'var(--mint-soft)', borderRadius: '12px' }}>
              Belum ada rekaman setoran. Ajak {profile.name} merekam hafalan di menu <strong>Taman Hafalan → Setor</strong>.
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {profile.voiceSubmissions.map((sub) => (
                <div
                  key={sub.id}
                  style={{
                    background: 'var(--mint-soft)',
                    border: '1.5px solid var(--line)',
                    borderRadius: '14px',
                    padding: '12px',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <div>
                      <div style={{ fontWeight: 800, fontSize: '14px' }}>
                        {sub.surahName} · {sub.ayatLabel}
                      </div>
                      <div style={{ fontSize: '11.5px', color: 'var(--muted)' }}>
                        Durasi 0:{String(sub.durationSec).padStart(2, '0')} · Status:{' '}
                        <strong
                          style={{
                            color:
                              sub.status === 'lancar'
                                ? '#059669'
                                : sub.status === 'ulang'
                                ? '#DC2626'
                                : '#D97706',
                          }}
                        >
                          {sub.status === 'lancar'
                            ? 'Lancar ✅'
                            : sub.status === 'ulang'
                            ? 'Perlu Diulang'
                            : 'Menunggu Cek'}
                        </strong>
                      </div>
                    </div>
                  </div>

                  {sub.audioDataUrl && (
                    <audio controls src={sub.audioDataUrl} style={{ width: '100%', height: '36px', marginBottom: '8px' }} />
                  )}

                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                      onClick={() => {
                        playSuccessSound();
                        onUpdateVoiceStatus(sub.id, 'lancar');
                      }}
                      className="btn-3d btn-teal"
                      style={{ flex: 1, padding: '8px', fontSize: '12.5px' }}
                    >
                      <CheckCircle2 size={15} /> Lancar (+5 ⭐)
                    </button>
                    <button
                      onClick={() => {
                        playTapSound();
                        onUpdateVoiceStatus(sub.id, 'ulang');
                      }}
                      className="btn-3d btn-mint"
                      style={{ flex: 1, padding: '8px', fontSize: '12.5px' }}
                    >
                      <RotateCcw size={15} /> Ulang Lagi
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
