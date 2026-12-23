import { useState } from 'react';
import { Volume2, CheckCircle2 } from 'lucide-react';
import { TAJWID_CHAPTERS } from '../data/tajwid';
import type { ChildProfile } from '../types';
import { ModuleHeader } from '../components/ModuleHeader';
import { playTapSound, playSuccessSound, playErrorSound, speakText } from '../utils/audio';

interface TajwidCeriaProps {
  profile: ChildProfile;
  onBack: () => void;
  onCompleteTajwid: (id: string) => void;
}

export function TajwidCeria({ profile, onBack, onCompleteTajwid }: TajwidCeriaProps) {
  const [chapterIdx, setChapterIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const chapter = TAJWID_CHAPTERS[chapterIdx];
  const isDone = profile.completedTajwid.includes(chapter.id);

  const handleAnswer = (optIdx: number) => {
    setSelectedOption(optIdx);
    if (optIdx === chapter.quizCorrectIndex) {
      playSuccessSound();
      onCompleteTajwid(chapter.id);
    } else {
      playErrorSound();
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
      <ModuleHeader
        title="Tajwid Ceria"
        subtitle="6 bab hukum tajwid dasar"
        stars={profile.stars}
        onBack={onBack}
      />

      <div style={{ padding: '16px', flex: 1 }}>
        <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '8px', marginBottom: '12px' }}>
          {TAJWID_CHAPTERS.map((c, i) => {
            const active = i === chapterIdx;
            const done = profile.completedTajwid.includes(c.id);
            return (
              <button
                key={c.id}
                onClick={() => {
                  playTapSound();
                  setChapterIdx(i);
                  setSelectedOption(null);
                }}
                style={{
                  flexShrink: 0,
                  padding: '8px 12px',
                  borderRadius: '14px',
                  border: active ? `2px solid ${c.color}` : '1.5px solid var(--line)',
                  background: active ? c.color : 'white',
                  color: active ? 'white' : 'var(--ink)',
                  fontWeight: 700,
                  fontSize: '12.5px',
                  cursor: 'pointer',
                }}
              >
                {done && '✅ '}Bab {i + 1}
              </button>
            );
          })}
        </div>

        <div className="card-soft animate-pop" style={{ padding: '18px', marginBottom: '14px' }}>
          <div
            style={{
              display: 'inline-block',
              background: chapter.color,
              color: 'white',
              fontSize: '11px',
              fontWeight: 800,
              padding: '4px 10px',
              borderRadius: '999px',
              marginBottom: '8px',
            }}
          >
            BAB {chapterIdx + 1} {isDone ? '· SUDAH DIKUASAI' : ''}
          </div>
          <h2 style={{ margin: '0 0 8px', fontSize: '19px', fontWeight: 800 }}>{chapter.title}</h2>
          <p style={{ margin: '0 0 12px', fontSize: '13.5px', color: 'var(--muted)', lineHeight: 1.5 }}>
            {chapter.ruleSummary}
          </p>

          <div
            style={{
              background: 'var(--mint-soft)',
              borderRadius: '14px',
              padding: '12px',
              marginBottom: '12px',
            }}
          >
            <div style={{ fontSize: '11px', fontWeight: 700, color: 'var(--teal)' }}>Huruf-hurufnya:</div>
            <div className="arabic-text" style={{ fontSize: '22px', fontWeight: 700, textAlign: 'center', marginTop: '4px' }}>
              {chapter.letters}
            </div>
          </div>

          <div
            style={{
              background: '#FFFBEB',
              border: '1.5px solid #FDE68A',
              borderRadius: '14px',
              padding: '14px',
              textAlign: 'center',
              marginBottom: '12px',
            }}
          >
            <div className="arabic-text" style={{ fontSize: '28px', fontWeight: 700, color: chapter.color }}>
              {chapter.exampleArabic}
            </div>
            <div style={{ fontWeight: 700, fontSize: '14px', marginTop: '4px' }}>{chapter.exampleLatin}</div>
            <div style={{ fontSize: '12px', color: 'var(--muted)', marginTop: '4px' }}>{chapter.explanation}</div>
            <button
              onClick={() => speakText(chapter.exampleArabic, 'ar-SA')}
              className="btn-3d btn-teal"
              style={{ marginTop: '10px', padding: '8px 14px', fontSize: '12.5px' }}
            >
              <Volume2 size={15} /> Dengar Contoh
            </button>
          </div>
        </div>

        {/* Mini Quiz */}
        <div className="card-soft" style={{ padding: '16px' }}>
          <div style={{ fontWeight: 800, fontSize: '14px', marginBottom: '8px' }}>🎯 Kuis Tajwid</div>
          <p style={{ margin: '0 0 12px', fontSize: '13.5px', fontWeight: 600 }}>{chapter.quizQuestion}</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {chapter.quizOptions.map((opt, idx) => {
              const chosen = selectedOption === idx;
              const isCorrect = idx === chapter.quizCorrectIndex;
              let bg = 'var(--mint-soft)';
              let border = 'var(--line)';
              if (chosen) {
                bg = isCorrect ? '#ECFDF5' : '#FEE2E2';
                border = isCorrect ? '#10B981' : '#EF4444';
              }
              return (
                <button
                  key={opt}
                  onClick={() => handleAnswer(idx)}
                  style={{
                    textAlign: 'left',
                    padding: '11px 14px',
                    borderRadius: '12px',
                    border: `2px solid ${border}`,
                    background: bg,
                    fontWeight: 700,
                    fontSize: '13px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <span>{opt}</span>
                  {chosen && isCorrect && <CheckCircle2 size={18} color="#10B981" />}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
