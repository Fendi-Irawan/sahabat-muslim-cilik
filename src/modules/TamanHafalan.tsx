import { useState, useRef, useEffect } from 'react';
import { Volume2, Repeat, Lightbulb, Mic, Square, CheckCircle2, Calendar, RotateCcw } from 'lucide-react';
import { QURAN_SURAHS } from '../data/quran';
import type { ChildProfile } from '../types';
import { ModuleHeader } from '../components/ModuleHeader';
import { playSuccessSound, playErrorSound, playTapSound, speakText, stopSpeaking } from '../utils/audio';

interface TamanHafalanProps {
  profile: ChildProfile;
  onBack: () => void;
  onCompleteSurah: (surahId: string) => void;
  onToggleMurojaah: () => void;
  onAddVoice: (sub: { surahName: string; ayatLabel: string; audioDataUrl: string; durationSec: number }) => void;
}

type TabMode = 'dengar' | 'susun' | 'setor' | 'murojaah';

export function TamanHafalan({
  profile,
  onBack,
  onCompleteSurah,
  onToggleMurojaah,
  onAddVoice,
}: TamanHafalanProps) {
  const [selectedSurahId, setSelectedSurahId] = useState(QURAN_SURAHS[1].id); // Default Al-Ikhlas
  const [tab, setTab] = useState<TabMode>('susun');
  const [ayahIdx, setAyahIdx] = useState(0);
  const [isLooping, setIsLooping] = useState(false);

  // Susun Ayat game state
  const surah = QURAN_SURAHS.find((s) => s.id === selectedSurahId) ?? QURAN_SURAHS[0];
  const currentAyah = surah.ayahs[ayahIdx] ?? surah.ayahs[0];
  const [shuffledWords, setShuffledWords] = useState<{ word: string; idx: number }[]>([]);
  const [placedIndices, setPlacedIndices] = useState<number[]>([]);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [ayahSolved, setAyahSolved] = useState(false);

  // Voice recording state
  const [isRecording, setIsRecording] = useState(false);
  const [recordSec, setRecordSec] = useState(0);
  const [micError, setMicError] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    const tokens = currentAyah.words.map((word, idx) => ({ word, idx }));
    // Deterministic-friendly shuffle
    const copy = [...tokens];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    setShuffledWords(copy);
    setPlacedIndices([]);
    setAyahSolved(false);
  }, [selectedSurahId, ayahIdx, currentAyah.words]);

  useEffect(() => {
    return () => {
      stopSpeaking();
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, []);

  const handleWordTap = (originalIdx: number) => {
    if (ayahSolved || placedIndices.includes(originalIdx)) return;
    const expectedIdx = placedIndices.length;
    if (originalIdx === expectedIdx) {
      playTapSound();
      const next = [...placedIndices, originalIdx];
      setPlacedIndices(next);
      if (next.length === currentAyah.words.length) {
        setAyahSolved(true);
        playSuccessSound();
        speakText(currentAyah.arabic, 'ar-SA');
        if (ayahIdx === surah.ayahs.length - 1) {
          onCompleteSurah(surah.id);
        }
      }
    } else {
      playErrorSound();
    }
  };

  const handleHint = () => {
    if (ayahSolved) return;
    const nextExpected = placedIndices.length;
    setHintsUsed((h) => h + 1);
    handleWordTap(nextExpected);
  };

  const handlePlayAyah = () => {
    speakText(currentAyah.arabic, 'ar-SA', {
      onEnd: () => {
        if (isLooping) {
          setTimeout(() => speakText(currentAyah.arabic, 'ar-SA'), 600);
        }
      },
    });
  };

  const startRecording = async () => {
    setMicError('');
    setSavedNotice(false);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      chunksRef.current = [];
      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };
      recorder.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        const reader = new FileReader();
        reader.onloadend = () => {
          onAddVoice({
            surahName: surah.name,
            ayatLabel: `Ayat 1–${surah.ayahs.length}`,
            audioDataUrl: String(reader.result || ''),
            durationSec: Math.max(1, recordSec),
          });
          playSuccessSound();
          setSavedNotice(true);
        };
        reader.readAsDataURL(blob);
      };
      mediaRecorderRef.current = recorder;
      recorder.start();
      setIsRecording(true);
      setRecordSec(0);
      timerRef.current = window.setInterval(() => setRecordSec((s) => s + 1), 1000);
    } catch {
      setMicError('Izin mikrofon tidak tersedia di browser ini. Coba izinkan mikrofon atau gunakan perangkat dengan mic.');
    }
  };

  const stopRecording = () => {
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    mediaRecorderRef.current?.stop();
    setIsRecording(false);
  };

  const today = new Date().toISOString().slice(0, 10);
  const murojaahDoneToday = profile.murojaahDates.includes(today);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
      <ModuleHeader
        title="Taman Hafalan"
        subtitle="Dengar, susun ayat & setor ke Ayah Bunda"
        stars={profile.stars}
        onBack={onBack}
      />

      <div style={{ padding: '16px', flex: 1 }}>
        {/* Surah Selector */}
        <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '8px', marginBottom: '12px' }}>
          {QURAN_SURAHS.map((s) => {
            const active = s.id === surah.id;
            const done = profile.completedSurahs.includes(s.id);
            return (
              <button
                key={s.id}
                onClick={() => {
                  playTapSound();
                  setSelectedSurahId(s.id);
                  setAyahIdx(0);
                }}
                style={{
                  flexShrink: 0,
                  padding: '8px 14px',
                  borderRadius: '14px',
                  border: active ? '2px solid var(--teal)' : '1.5px solid var(--line)',
                  background: active ? 'var(--teal)' : 'var(--mint-soft)',
                  color: active ? 'white' : 'var(--ink)',
                  fontWeight: 700,
                  fontSize: '13px',
                  cursor: 'pointer',
                  fontFamily: 'Lexend, sans-serif',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '5px',
                }}
              >
                {done && <span>✅</span>}
                {s.name}
              </button>
            );
          })}
        </div>

        {/* Mode Tabs */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '6px', marginBottom: '16px' }}>
          {[
            { id: 'dengar', label: 'Dengar' },
            { id: 'susun', label: 'Susun Ayat' },
            { id: 'setor', label: 'Setor' },
            { id: 'murojaah', label: 'Jadwal' },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => {
                playTapSound();
                setTab(t.id as TabMode);
              }}
              style={{
                padding: '9px 6px',
                borderRadius: '12px',
                border: 'none',
                background: tab === t.id ? 'var(--emas)' : 'var(--mint)',
                color: 'var(--ink)',
                fontWeight: 700,
                fontSize: '12px',
                cursor: 'pointer',
                fontFamily: 'Lexend, sans-serif',
              }}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* TAB 1: DENGAR */}
        {tab === 'dengar' && (
          <div className="card-soft animate-pop" style={{ padding: '18px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <span style={{ fontWeight: 700, fontSize: '13px', color: 'var(--teal)' }}>
                {surah.name} · Ayat {currentAyah.number} / {surah.ayahs.length}
              </span>
              <button
                onClick={() => setIsLooping((v) => !v)}
                style={{
                  background: isLooping ? 'var(--teal)' : 'var(--mint)',
                  color: isLooping ? 'white' : 'var(--tealtua)',
                  border: 'none',
                  borderRadius: '999px',
                  padding: '5px 10px',
                  fontSize: '11.5px',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                }}
              >
                <Repeat size={13} /> {isLooping ? 'Putar Berulang: ON' : 'Putar Berulang'}
              </button>
            </div>

            <div
              className="arabic-text"
              style={{
                fontSize: '28px',
                textAlign: 'center',
                padding: '18px 10px',
                background: 'var(--mint-soft)',
                borderRadius: '16px',
                marginBottom: '12px',
                color: 'var(--ink)',
              }}
            >
              {currentAyah.arabic}
            </div>

            <div style={{ fontWeight: 700, fontSize: '14px', color: 'var(--tealtua)', marginBottom: '4px' }}>
              {currentAyah.latin}
            </div>
            <div style={{ fontSize: '13px', color: 'var(--muted)', marginBottom: '16px' }}>
              &ldquo;{currentAyah.meaning}&rdquo;
            </div>

            <div style={{ display: 'flex', gap: '10px' }}>
              <button onClick={handlePlayAyah} className="btn-3d btn-teal" style={{ flex: 1, padding: '12px' }}>
                <Volume2 size={18} /> Dengar Ayat
              </button>
              <button
                onClick={() => setAyahIdx((i) => (i + 1) % surah.ayahs.length)}
                className="btn-3d btn-mint"
                style={{ padding: '12px 16px' }}
              >
                Ayat Berikutnya
              </button>
            </div>
          </div>
        )}

        {/* TAB 2: SUSUN AYAT */}
        {tab === 'susun' && (
          <div className="card-soft animate-pop" style={{ padding: '18px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
              <span style={{ fontWeight: 800, fontSize: '14px', color: 'var(--teal)' }}>
                Susun {surah.name} · Ayat {currentAyah.number}
              </span>
              <button
                onClick={handleHint}
                style={{
                  background: '#FEF3C7',
                  color: '#92400E',
                  border: '1.5px solid #FDE68A',
                  borderRadius: '999px',
                  padding: '4px 10px',
                  fontSize: '11.5px',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                }}
              >
                <Lightbulb size={13} /> Petunjuk ({hintsUsed})
              </button>
            </div>

            <p style={{ fontSize: '12.5px', color: 'var(--muted)', margin: '0 0 12px' }}>
              Ketuk kata Arab sesuai urutan ayat dari kanan ke kiri!
            </p>

            {/* Target slots */}
            <div
              style={{
                minHeight: '72px',
                background: 'var(--mint-soft)',
                border: '2px dashed var(--teal)',
                borderRadius: '16px',
                padding: '12px',
                display: 'flex',
                flexWrap: 'wrap',
                flexDirection: 'row-reverse',
                gap: '8px',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '16px',
              }}
            >
              {placedIndices.length === 0 ? (
                <span style={{ fontSize: '12.5px', color: 'var(--muted)' }}>
                  Kotak susunan ayat masih kosong...
                </span>
              ) : (
                placedIndices.map((idx) => (
                  <span
                    key={idx}
                    className="arabic-text animate-pop"
                    style={{
                      background: 'var(--teal)',
                      color: 'white',
                      padding: '6px 14px',
                      borderRadius: '12px',
                      fontSize: '22px',
                      fontWeight: 600,
                    }}
                  >
                    {currentAyah.words[idx]}
                  </span>
                ))
              )}
            </div>

            {/* Word bank */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '10px',
                justifyContent: 'center',
                marginBottom: '16px',
              }}
            >
              {shuffledWords.map((item) => {
                const used = placedIndices.includes(item.idx);
                return (
                  <button
                    key={item.idx}
                    disabled={used}
                    onClick={() => handleWordTap(item.idx)}
                    className="arabic-text btn-3d btn-mint"
                    style={{
                      padding: '8px 16px',
                      fontSize: '22px',
                      opacity: used ? 0.3 : 1,
                      cursor: used ? 'default' : 'pointer',
                    }}
                  >
                    {item.word}
                  </button>
                );
              })}
            </div>

            {ayahSolved ? (
              <div
                className="animate-pop"
                style={{
                  background: '#ECFDF5',
                  border: '2px solid #6EE7B7',
                  borderRadius: '16px',
                  padding: '14px',
                  textAlign: 'center',
                }}
              >
                <div style={{ fontWeight: 800, color: '#065F46', marginBottom: '4px' }}>
                  MasyaAllah, Benar! ⭐ +3 Bintang
                </div>
                <div style={{ fontSize: '12.5px', color: '#047857', marginBottom: '10px' }}>
                  &ldquo;{currentAyah.meaning}&rdquo;
                </div>
                {ayahIdx < surah.ayahs.length - 1 ? (
                  <button
                    onClick={() => setAyahIdx((i) => i + 1)}
                    className="btn-3d btn-teal"
                    style={{ padding: '10px 18px' }}
                  >
                    Lanjut Ayat {ayahIdx + 2}
                  </button>
                ) : (
                  <button
                    onClick={() => setAyahIdx(0)}
                    className="btn-3d btn-gold"
                    style={{ padding: '10px 18px' }}
                  >
                    <RotateCcw size={16} /> Ulangi Surah Ini
                  </button>
                )}
              </div>
            ) : (
              <div style={{ textAlign: 'center', fontSize: '12px', color: 'var(--muted)' }}>
                Arti: &ldquo;{currentAyah.meaning}&rdquo;
              </div>
            )}
          </div>
        )}

        {/* TAB 3: SETOR SUARA */}
        {tab === 'setor' && (
          <div className="card-soft animate-pop" style={{ padding: '20px', textAlign: 'center' }}>
            <h3 style={{ margin: '0 0 6px', fontSize: '16px', fontWeight: 800 }}>
              Setor Hafalan ke Ayah Bunda
            </h3>
            <p style={{ margin: '0 0 16px', fontSize: '13px', color: 'var(--muted)' }}>
              Rekam bacaan <strong>{surah.name}</strong> tanpa mengintip ayat, lalu Ayah/Bunda dapat mendengarkannya di Mode Orang Tua!
            </p>

            <div
              style={{
                background: 'var(--mint-soft)',
                borderRadius: '18px',
                padding: '20px',
                marginBottom: '14px',
              }}
            >
              <div style={{ fontSize: '32px', fontWeight: 800, color: isRecording ? 'var(--merah)' : 'var(--teal)', marginBottom: '10px' }}>
                0:{String(recordSec).padStart(2, '0')}
              </div>

              {!isRecording ? (
                <button onClick={startRecording} className="btn-3d btn-red" style={{ padding: '14px 24px', fontSize: '15px' }}>
                  <Mic size={20} /> Mulai Rekam Hafalan
                </button>
              ) : (
                <button onClick={stopRecording} className="btn-3d btn-teal" style={{ padding: '14px 24px', fontSize: '15px' }}>
                  <Square size={18} /> Selesai & Simpan
                </button>
              )}
            </div>

            {micError && (
              <div style={{ color: '#DC2626', fontSize: '12.5px', background: '#FEE2E2', padding: '10px', borderRadius: '12px' }}>
                {micError}
              </div>
            )}

            {savedNotice && (
              <div className="animate-pop" style={{ color: '#065F46', fontSize: '13px', background: '#ECFDF5', padding: '10px', borderRadius: '12px', fontWeight: 700 }}>
                Alhamdulillah! Rekaman tersimpan & siap dicek Ayah Bunda (+5 Bintang ⭐)
              </div>
            )}
          </div>
        )}

        {/* TAB 4: JADWAL MUROJAAH */}
        {tab === 'murojaah' && (
          <div className="card-soft animate-pop" style={{ padding: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
              <Calendar size={20} color="var(--teal)" />
              <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 800 }}>Jadwal Murojaah Harian</h3>
            </div>
            <p style={{ fontSize: '13px', color: 'var(--muted)', margin: '0 0 14px' }}>
              Tandai setiap hari setelah mengulang hafalan agar hafalan semakin kuat!
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '6px', marginBottom: '16px' }}>
              {Array.from({ length: 7 }).map((_, idx) => {
                const d = new Date(Date.now() - (6 - idx) * 86400000);
                const iso = d.toISOString().slice(0, 10);
                const checked = profile.murojaahDates.includes(iso);
                const dayName = d.toLocaleDateString('id-ID', { weekday: 'short' });
                return (
                  <div
                    key={iso}
                    style={{
                      background: checked ? 'var(--teal)' : 'var(--mint-soft)',
                      color: checked ? 'white' : 'var(--muted)',
                      borderRadius: '12px',
                      padding: '10px 4px',
                      textAlign: 'center',
                      border: '1.5px solid var(--line)',
                    }}
                  >
                    <div style={{ fontSize: '10px', fontWeight: 700 }}>{dayName}</div>
                    <div style={{ fontSize: '16px', marginTop: '4px' }}>{checked ? '✅' : '○'}</div>
                  </div>
                );
              })}
            </div>

            <button
              onClick={() => {
                if (!murojaahDoneToday) {
                  playSuccessSound();
                  onToggleMurojaah();
                }
              }}
              disabled={murojaahDoneToday}
              className={`btn-3d ${murojaahDoneToday ? 'btn-mint' : 'btn-gold'}`}
              style={{ width: '100%', padding: '12px' }}
            >
              <CheckCircle2 size={18} />
              {murojaahDoneToday ? 'Murojaah Hari Ini Sudah Selesai!' : 'Tandai Murojaah Hari Ini (+5 ⭐)'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
