import { useState } from 'react';
import { Volume2 } from 'lucide-react';
import { ADAB_SCENARIOS } from '../data/adab';
import type { ChildProfile } from '../types';
import { ModuleHeader } from '../components/ModuleHeader';
import { playTapSound, playSuccessSound, playErrorSound, speakText } from '../utils/audio';

interface AdabkuProps {
  profile: ChildProfile;
  onBack: () => void;
  onCompleteAdab: (id: string) => void;
}

export function Adabku({ profile, onBack, onCompleteAdab }: AdabkuProps) {
  const [idx, setIdx] = useState(0);
  const [chosenOpt, setChosenOpt] = useState<number | null>(null);

  const scenario = ADAB_SCENARIOS[idx];

  const handleSelect = (optIdx: number) => {
    setChosenOpt(optIdx);
    const opt = scenario.options[optIdx];
    if (opt.isGood) {
      playSuccessSound();
      onCompleteAdab(scenario.id);
    } else {
      playErrorSound();
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
      <ModuleHeader
        title="Adabku"
        subtitle="Akhlak mulia dalam keseharian"
        stars={profile.stars}
        onBack={onBack}
      />

      <div style={{ padding: '16px', flex: 1 }}>
        <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '8px', marginBottom: '12px' }}>
          {ADAB_SCENARIOS.map((s, i) => {
            const active = i === idx;
            const done = profile.completedAdab.includes(s.id);
            return (
              <button
                key={s.id}
                onClick={() => {
                  playTapSound();
                  setIdx(i);
                  setChosenOpt(null);
                }}
                style={{
                  flexShrink: 0,
                  padding: '8px 12px',
                  borderRadius: '14px',
                  border: active ? '2px solid var(--teal)' : '1.5px solid var(--line)',
                  background: active ? 'var(--teal)' : 'white',
                  color: active ? 'white' : 'var(--ink)',
                  fontWeight: 700,
                  fontSize: '12px',
                  cursor: 'pointer',
                }}
              >
                {s.icon} {done ? '✅ ' : ''}
                {s.title}
              </button>
            );
          })}
        </div>

        <div className="card-soft animate-pop" style={{ padding: '18px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
            <span style={{ fontSize: '36px' }}>{scenario.icon}</span>
            <button
              onClick={() => speakText(`${scenario.story} ${scenario.question}`, 'id-ID')}
              className="btn-3d btn-mint"
              style={{ padding: '8px 12px', fontSize: '12px' }}
            >
              <Volume2 size={15} /> Bacakan
            </button>
          </div>

          <h2 style={{ margin: '0 0 8px', fontSize: '18px', fontWeight: 800 }}>{scenario.title}</h2>
          <p style={{ margin: '0 0 12px', fontSize: '14px', color: 'var(--ink)', lineHeight: 1.55, background: 'var(--mint-soft)', padding: '12px', borderRadius: '14px' }}>
            {scenario.story}
          </p>

          <div style={{ fontWeight: 800, fontSize: '14px', marginBottom: '10px', color: 'var(--tealtua)' }}>
            {scenario.question}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '14px' }}>
            {scenario.options.map((opt, optIdx) => {
              const selected = chosenOpt === optIdx;
              return (
                <button
                  key={opt.text}
                  onClick={() => handleSelect(optIdx)}
                  style={{
                    textAlign: 'left',
                    padding: '13px 14px',
                    borderRadius: '14px',
                    border: selected
                      ? opt.isGood
                        ? '2px solid #10B981'
                        : '2px solid #EF4444'
                      : '2px solid var(--line)',
                    background: selected ? (opt.isGood ? '#ECFDF5' : '#FEE2E2') : 'white',
                    fontWeight: 600,
                    fontSize: '13.5px',
                    cursor: 'pointer',
                    lineHeight: 1.4,
                  }}
                >
                  {opt.text}
                </button>
              );
            })}
          </div>

          {chosenOpt !== null && (
            <div
              className="animate-pop"
              style={{
                padding: '14px',
                borderRadius: '14px',
                background: scenario.options[chosenOpt].isGood ? '#ECFDF5' : '#FEF3C7',
                border: '1.5px solid var(--line)',
                fontSize: '13px',
                lineHeight: 1.5,
              }}
            >
              <div style={{ fontWeight: 800, marginBottom: '4px' }}>
                {scenario.options[chosenOpt].feedback}
              </div>
              <div style={{ color: 'var(--muted)' }}>
                🌟 <strong>Sunnah:</strong> {scenario.sunnahTip}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
