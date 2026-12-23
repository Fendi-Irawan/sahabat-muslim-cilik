import { useState } from 'react';
import { Volume2, CheckCircle2 } from 'lucide-react';
import { SIRAH_STORIES } from '../data/sirah';
import type { ChildProfile } from '../types';
import { ModuleHeader } from '../components/ModuleHeader';
import { playTapSound, playSuccessSound, playErrorSound, speakText } from '../utils/audio';

interface SirahAdventureProps {
  profile: ChildProfile;
  onBack: () => void;
  onCompleteSirah: (id: string) => void;
}

export function SirahAdventure({ profile, onBack, onCompleteSirah }: SirahAdventureProps) {
  const [storyIdx, setStoryIdx] = useState(0);
  const [chosenOpt, setChosenOpt] = useState<number | null>(null);

  const story = SIRAH_STORIES[storyIdx];
  const isDone = profile.completedSirah.includes(story.id);

  const handleAnswer = (optIdx: number) => {
    setChosenOpt(optIdx);
    if (optIdx === story.quizCorrectIndex) {
      playSuccessSound();
      onCompleteSirah(story.id);
    } else {
      playErrorSound();
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
      <ModuleHeader
        title="Sirah Adventure"
        subtitle="Kisah teladan Nabi Muhammad ﷺ"
        stars={profile.stars}
        onBack={onBack}
      />

      <div style={{ padding: '16px', flex: 1 }}>
        <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '8px', marginBottom: '12px' }}>
          {SIRAH_STORIES.map((s, idx) => {
            const active = idx === storyIdx;
            const done = profile.completedSirah.includes(s.id);
            return (
              <button
                key={s.id}
                onClick={() => {
                  playTapSound();
                  setStoryIdx(idx);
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
                {s.icon} {done ? '✅ ' : ''}Kisah {idx + 1}
              </button>
            );
          })}
        </div>

        <div className="card-soft animate-pop" style={{ padding: '18px', marginBottom: '14px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
            <span
              style={{
                background: 'var(--mint)',
                color: 'var(--tealtua)',
                padding: '4px 10px',
                borderRadius: '999px',
                fontSize: '11px',
                fontWeight: 800,
              }}
            >
              {story.era} {isDone ? '· ✅ Selesai' : ''}
            </span>
            <button
              onClick={() => speakText(`${story.title}. ${story.summary}`, 'id-ID')}
              className="btn-3d btn-mint"
              style={{ padding: '7px 12px', fontSize: '12px' }}
            >
              <Volume2 size={15} /> Dengarkan
            </button>
          </div>

          <div style={{ fontSize: '38px', marginBottom: '6px' }}>{story.icon}</div>
          <h2 style={{ margin: '0 0 10px', fontSize: '19px', fontWeight: 800 }}>{story.title}</h2>
          <p style={{ margin: '0 0 12px', fontSize: '14px', lineHeight: 1.6, color: 'var(--ink)' }}>
            {story.summary}
          </p>

          <div
            style={{
              background: '#FFFBEB',
              border: '1.5px solid #FDE68A',
              borderRadius: '14px',
              padding: '12px',
              fontSize: '13px',
              color: '#92400E',
            }}
          >
            💡 <strong>Hikmah:</strong> {story.lesson}
          </div>
        </div>

        <div className="card-soft" style={{ padding: '16px' }}>
          <div style={{ fontWeight: 800, fontSize: '14px', marginBottom: '6px' }}>🎯 Kuis Sirah</div>
          <p style={{ margin: '0 0 10px', fontSize: '13.5px', fontWeight: 600 }}>{story.quizQuestion}</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {story.quizOptions.map((opt, i) => {
              const selected = chosenOpt === i;
              const isCorrect = i === story.quizCorrectIndex;
              return (
                <button
                  key={opt}
                  onClick={() => handleAnswer(i)}
                  style={{
                    textAlign: 'left',
                    padding: '11px 14px',
                    borderRadius: '12px',
                    border: selected
                      ? isCorrect
                        ? '2px solid #10B981'
                        : '2px solid #EF4444'
                      : '1.5px solid var(--line)',
                    background: selected ? (isCorrect ? '#ECFDF5' : '#FEE2E2') : 'var(--mint-soft)',
                    fontWeight: 700,
                    fontSize: '13px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <span>{opt}</span>
                  {selected && isCorrect && <CheckCircle2 size={17} color="#10B981" />}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
