import { useState } from 'react';
import { Volume2, CheckCircle2 } from 'lucide-react';
import { DOA_LIST } from '../data/doa';
import type { ChildProfile } from '../types';
import { ModuleHeader } from '../components/ModuleHeader';
import { playTapSound, playSuccessSound, speakText } from '../utils/audio';

interface DoaHariankuProps {
  profile: ChildProfile;
  onBack: () => void;
  onCompleteDoa: (id: string) => void;
}

export function DoaHarianku({ profile, onBack, onCompleteDoa }: DoaHariankuProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const doa = DOA_LIST[selectedIdx];
  const isDone = profile.completedDoa.includes(doa.id);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
      <ModuleHeader
        title="Doa Harianku"
        subtitle="Hafalkan doa sehari-hari dengan mudah"
        stars={profile.stars}
        onBack={onBack}
      />

      <div style={{ padding: '16px', flex: 1 }}>
        <div className="card-soft animate-pop" style={{ padding: '18px', marginBottom: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
            <span style={{ fontSize: '32px' }}>{doa.icon}</span>
            <div>
              <h2 style={{ margin: 0, fontSize: '18px', fontWeight: 800 }}>{doa.title}</h2>
              <span style={{ fontSize: '12px', color: 'var(--teal)', fontWeight: 700 }}>
                {isDone ? '✅ Sudah Hafal' : 'Yuk baca bersama!'}
              </span>
            </div>
          </div>

          <div
            className="arabic-text"
            style={{
              background: 'var(--mint-soft)',
              borderRadius: '16px',
              padding: '16px 12px',
              fontSize: '25px',
              textAlign: 'center',
              marginBottom: '12px',
            }}
          >
            {doa.arabic}
          </div>

          <div style={{ fontWeight: 700, fontSize: '14px', color: 'var(--tealtua)', marginBottom: '4px' }}>
            {doa.latin}
          </div>
          <div style={{ fontSize: '13px', color: 'var(--muted)', marginBottom: '16px', lineHeight: 1.5 }}>
            Artinya: &ldquo;{doa.meaning}&rdquo;
          </div>

          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              onClick={() => speakText(doa.arabic, 'ar-SA')}
              className="btn-3d btn-teal"
              style={{ flex: 1, padding: '11px' }}
            >
              <Volume2 size={17} /> Dengar Doa
            </button>
            <button
              onClick={() => {
                playSuccessSound();
                onCompleteDoa(doa.id);
              }}
              className="btn-3d btn-gold"
              style={{ padding: '11px 16px' }}
            >
              <CheckCircle2 size={17} /> {isDone ? 'Hafal!' : 'Sudah Hafal (+3 ⭐)'}
            </button>
          </div>
        </div>

        <h3 style={{ margin: '0 0 10px', fontSize: '14px', fontWeight: 800 }}>Daftar Doa ({DOA_LIST.length})</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
          {DOA_LIST.map((d, idx) => {
            const active = idx === selectedIdx;
            const done = profile.completedDoa.includes(d.id);
            return (
              <button
                key={d.id}
                onClick={() => {
                  playTapSound();
                  setSelectedIdx(idx);
                }}
                style={{
                  textAlign: 'left',
                  padding: '10px 12px',
                  borderRadius: '14px',
                  border: active ? '2px solid var(--teal)' : '1.5px solid var(--line)',
                  background: active ? 'var(--mint)' : 'white',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                <span style={{ fontSize: '20px' }}>{d.icon}</span>
                <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--ink)' }}>
                  {done && '✅ '}
                  {d.title}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
