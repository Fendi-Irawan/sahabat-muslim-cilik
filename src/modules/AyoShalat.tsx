import { useState } from 'react';
import { Volume2, CheckCircle2 } from 'lucide-react';
import { SHALAT_STEPS } from '../data/shalat';
import type { ChildProfile } from '../types';
import { ModuleHeader } from '../components/ModuleHeader';
import { playTapSound, playSuccessSound, speakText } from '../utils/audio';

interface AyoShalatProps {
  profile: ChildProfile;
  onBack: () => void;
  onCompleteStep: (id: string) => void;
}

export function AyoShalat({ profile, onBack, onCompleteStep }: AyoShalatProps) {
  const [stepIdx, setStepIdx] = useState(0);
  const [gender, setGender] = useState<'boy' | 'girl'>('boy');

  const step = SHALAT_STEPS[stepIdx];
  const isDone = profile.completedShalat.includes(step.id);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
      <ModuleHeader
        title="Ayo Shalat"
        subtitle="Panduan gerakan & bacaan shalat"
        stars={profile.stars}
        onBack={onBack}
      />

      <div style={{ padding: '16px', flex: 1 }}>
        {/* Boy / Girl Toggle */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
          <button
            onClick={() => {
              playTapSound();
              setGender('boy');
            }}
            className={`btn-3d ${gender === 'boy' ? 'btn-teal' : 'btn-mint'}`}
            style={{ flex: 1, padding: '9px', fontSize: '13px' }}
          >
            👦🏽 Mode Anak Laki-laki
          </button>
          <button
            onClick={() => {
              playTapSound();
              setGender('girl');
            }}
            className={`btn-3d ${gender === 'girl' ? 'btn-teal' : 'btn-mint'}`}
            style={{ flex: 1, padding: '9px', fontSize: '13px' }}
          >
            👧🏽 Mode Anak Perempuan
          </button>
        </div>

        {/* Step Pills */}
        <div style={{ display: 'flex', gap: '6px', overflowX: 'auto', paddingBottom: '8px', marginBottom: '12px' }}>
          {SHALAT_STEPS.map((s, idx) => {
            const active = idx === stepIdx;
            const done = profile.completedShalat.includes(s.id);
            return (
              <button
                key={s.id}
                onClick={() => {
                  playTapSound();
                  setStepIdx(idx);
                }}
                style={{
                  flexShrink: 0,
                  padding: '7px 12px',
                  borderRadius: '12px',
                  border: active ? '2px solid var(--teal)' : '1.5px solid var(--line)',
                  background: active ? 'var(--teal)' : done ? '#ECFDF5' : 'white',
                  color: active ? 'white' : 'var(--ink)',
                  fontWeight: 700,
                  fontSize: '12px',
                  cursor: 'pointer',
                }}
              >
                {s.order}. {s.title}
              </button>
            );
          })}
        </div>

        <div className="card-soft animate-pop" style={{ padding: '18px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
            <div
              style={{
                width: '56px',
                height: '56px',
                borderRadius: '18px',
                background: 'var(--mint)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '32px',
              }}
            >
              {step.icon}
            </div>
            <div>
              <div style={{ fontSize: '11.5px', fontWeight: 700, color: 'var(--teal)' }}>
                Urutan ke-{step.order} dari {SHALAT_STEPS.length}
              </div>
              <h2 style={{ margin: 0, fontSize: '19px', fontWeight: 800 }}>{step.title}</h2>
            </div>
          </div>

          <div
            style={{
              background: 'var(--mint-soft)',
              borderRadius: '14px',
              padding: '12px',
              fontSize: '13px',
              color: 'var(--ink)',
              marginBottom: '12px',
              lineHeight: 1.5,
            }}
          >
            <strong>Gerakan:</strong> {gender === 'boy' ? step.postureBoy : step.postureGirl}
          </div>

          <div
            className="arabic-text"
            style={{
              background: '#FFFBEB',
              border: '1.5px solid #FDE68A',
              borderRadius: '16px',
              padding: '14px',
              fontSize: '23px',
              textAlign: 'center',
              marginBottom: '10px',
            }}
          >
            {step.arabic}
          </div>

          <div style={{ fontWeight: 700, fontSize: '13.5px', color: 'var(--tealtua)', marginBottom: '4px' }}>
            {step.latin}
          </div>
          <div style={{ fontSize: '12.5px', color: 'var(--muted)', marginBottom: '12px' }}>
            &ldquo;{step.meaning}&rdquo;
          </div>
          <div style={{ fontSize: '12px', background: '#EEF2FF', color: '#3730A3', padding: '8px 12px', borderRadius: '10px', marginBottom: '14px' }}>
            💡 <strong>Tips:</strong> {step.tip}
          </div>

          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              onClick={() => speakText(step.arabic, 'ar-SA')}
              className="btn-3d btn-teal"
              style={{ flex: 1, padding: '11px' }}
            >
              <Volume2 size={17} /> Dengar Bacaan
            </button>
            <button
              onClick={() => {
                playSuccessSound();
                onCompleteStep(step.id);
              }}
              className="btn-3d btn-gold"
              style={{ padding: '11px 14px' }}
            >
              <CheckCircle2 size={17} /> {isDone ? 'Bisa!' : 'Tandai Bisa'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
