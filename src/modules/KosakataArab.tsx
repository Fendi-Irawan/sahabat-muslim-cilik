import { useState, useMemo } from 'react';
import { Volume2, HelpCircle } from 'lucide-react';
import { KOSAKATA_LIST } from '../data/kosakata';
import type { ChildProfile } from '../types';
import { ModuleHeader } from '../components/ModuleHeader';
import { playTapSound, playSuccessSound, playErrorSound, speakText } from '../utils/audio';

interface KosakataArabProps {
  profile: ChildProfile;
  onBack: () => void;
  onCompleteWord: (id: string) => void;
}

const CATEGORIES = ['Semua', 'Hewan', 'Buah', 'Tubuh', 'Warna', 'Rumah'] as const;

export function KosakataArab({ profile, onBack, onCompleteWord }: KosakataArabProps) {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('Semua');
  const [quizMode, setQuizMode] = useState(false);
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizFeedback, setQuizFeedback] = useState<'correct' | 'wrong' | null>(null);

  const filtered = useMemo(
    () => (category === 'Semua' ? KOSAKATA_LIST : KOSAKATA_LIST.filter((k) => k.category === category)),
    [category]
  );

  const targetWord = KOSAKATA_LIST[quizIdx % KOSAKATA_LIST.length];
  const quizOptions = useMemo(() => {
    const others = KOSAKATA_LIST.filter((w) => w.id !== targetWord.id).slice(0, 2);
    return [targetWord, ...others].sort((a, b) => a.latin.localeCompare(b.latin));
  }, [targetWord]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
      <ModuleHeader
        title="Kosakata Arab"
        subtitle="Belajar kata benda bergambar & kuis"
        stars={profile.stars}
        onBack={onBack}
      />

      <div style={{ padding: '16px', flex: 1 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
          <div style={{ fontSize: '12.5px', fontWeight: 700, color: 'var(--muted)' }}>
            {profile.completedKosakata.length}/{KOSAKATA_LIST.length} kata dipelajari
          </div>
          <button
            onClick={() => {
              playTapSound();
              setQuizMode((v) => !v);
              setQuizFeedback(null);
            }}
            className={`btn-3d ${quizMode ? 'btn-mint' : 'btn-gold'}`}
            style={{ padding: '8px 14px', fontSize: '12.5px' }}
          >
            <HelpCircle size={15} /> {quizMode ? 'Mode Kartu' : 'Main Kuis'}
          </button>
        </div>

        {quizMode ? (
          <div className="card-soft animate-pop" style={{ padding: '20px', textAlign: 'center' }}>
            <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--teal)', marginBottom: '6px' }}>
              Tebak Arti Kata Arab Ini!
            </div>
            <div className="arabic-text" style={{ fontSize: '36px', fontWeight: 700, marginBottom: '6px' }}>
              {targetWord.arabic}
            </div>
            <div style={{ fontSize: '14px', fontWeight: 700, color: 'var(--muted)', marginBottom: '12px' }}>
              ({targetWord.latin})
            </div>
            <button
              onClick={() => speakText(targetWord.arabic, 'ar-SA')}
              className="btn-3d btn-mint"
              style={{ padding: '8px 14px', fontSize: '12.5px', marginBottom: '16px' }}
            >
              <Volume2 size={15} /> Dengar Suara
            </button>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', marginBottom: '14px' }}>
              {quizOptions.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => {
                    if (opt.id === targetWord.id) {
                      playSuccessSound();
                      setQuizFeedback('correct');
                      onCompleteWord(targetWord.id);
                    } else {
                      playErrorSound();
                      setQuizFeedback('wrong');
                    }
                  }}
                  style={{
                    background: 'var(--mint-soft)',
                    border: '2px solid var(--line)',
                    borderRadius: '16px',
                    padding: '14px 8px',
                    cursor: 'pointer',
                  }}
                >
                  <div style={{ fontSize: '32px' }}>{opt.icon}</div>
                  <div style={{ fontWeight: 700, fontSize: '13px', marginTop: '6px' }}>{opt.indonesian}</div>
                </button>
              ))}
            </div>

            {quizFeedback === 'correct' && (
              <div className="animate-pop" style={{ color: '#065F46', fontWeight: 800, fontSize: '14px' }}>
                Benar! Mumtaz! ⭐ +2 Bintang
                <div style={{ marginTop: '10px' }}>
                  <button
                    onClick={() => {
                      setQuizIdx((i) => i + 1);
                      setQuizFeedback(null);
                    }}
                    className="btn-3d btn-teal"
                    style={{ padding: '9px 18px' }}
                  >
                    Soal Berikutnya
                  </button>
                </div>
              </div>
            )}
            {quizFeedback === 'wrong' && (
              <div style={{ color: '#DC2626', fontWeight: 700, fontSize: '13px' }}>
                Belum tepat, coba pilih gambar yang lain ya!
              </div>
            )}
          </div>
        ) : (
          <>
            <div style={{ display: 'flex', gap: '6px', overflowX: 'auto', paddingBottom: '8px', marginBottom: '12px' }}>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    playTapSound();
                    setCategory(cat);
                  }}
                  style={{
                    flexShrink: 0,
                    padding: '7px 12px',
                    borderRadius: '999px',
                    border: 'none',
                    background: category === cat ? 'var(--teal)' : 'var(--mint)',
                    color: category === cat ? 'white' : 'var(--ink)',
                    fontWeight: 700,
                    fontSize: '12px',
                    cursor: 'pointer',
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' }}>
              {filtered.map((item) => {
                const done = profile.completedKosakata.includes(item.id);
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      speakText(item.arabic, 'ar-SA');
                      onCompleteWord(item.id);
                    }}
                    className="card-soft"
                    style={{
                      padding: '14px',
                      textAlign: 'center',
                      cursor: 'pointer',
                      borderColor: done ? 'var(--teal)' : 'var(--line)',
                      background: done ? '#F3FAF8' : 'white',
                    }}
                  >
                    <div style={{ fontSize: '34px', lineHeight: 1.1 }}>{item.icon}</div>
                    <div className="arabic-text" style={{ fontSize: '24px', fontWeight: 700, marginTop: '6px', color: 'var(--ink)' }}>
                      {item.arabic}
                    </div>
                    <div style={{ fontWeight: 800, fontSize: '13.5px', color: 'var(--teal)' }}>{item.latin}</div>
                    <div style={{ fontSize: '12px', color: 'var(--muted)' }}>{item.indonesian}</div>
                  </button>
                );
              })}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
