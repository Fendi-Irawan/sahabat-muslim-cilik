import { useState, useRef, useEffect } from 'react';
import { Volume2, Eraser, CheckCircle2 } from 'lucide-react';
import { HIJAIYAH_LETTERS } from '../data/hijaiyah';
import type { ChildProfile } from '../types';
import { ModuleHeader } from '../components/ModuleHeader';
import { playTapSound, playSuccessSound, speakText } from '../utils/audio';

interface KenalHurufProps {
  profile: ChildProfile;
  onBack: () => void;
  onCompleteHuruf: (id: string) => void;
}

export function KenalHuruf({ profile, onBack, onCompleteHuruf }: KenalHurufProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const letter = HIJAIYAH_LETTERS[selectedIdx];
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw faint guide letter
    ctx.save();
    ctx.fillStyle = 'rgba(8, 127, 120, 0.14)';
    ctx.font = 'bold 120px "Noto Naskh Arabic", serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(letter.char, canvas.width / 2, canvas.height / 2 + 6);
    ctx.restore();
  };

  useEffect(() => {
    clearCanvas();
  }, [selectedIdx]);

  const getPos = (e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    return {
      x: ((clientX - rect.left) / rect.width) * canvas.width,
      y: ((clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const startDraw = (e: React.MouseEvent | React.TouchEvent) => {
    isDrawingRef.current = true;
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    const { x, y } = getPos(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#087F78';
  };

  const moveDraw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawingRef.current) return;
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    const { x, y } = getPos(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const endDraw = () => {
    isDrawingRef.current = false;
  };

  const isDone = profile.completedHuruf.includes(letter.id);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
      <ModuleHeader
        title="Kenal Huruf Hijaiyah"
        subtitle="29 huruf, harakat & latihan menulis"
        stars={profile.stars}
        onBack={onBack}
      />

      <div style={{ padding: '16px', flex: 1 }}>
        {/* Active Letter Card */}
        <div className="card-soft animate-pop" style={{ padding: '18px', marginBottom: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
            <div>
              <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--teal)' }}>
                Huruf ke-{selectedIdx + 1} dari {HIJAIYAH_LETTERS.length}
              </span>
              <h2 style={{ margin: '2px 0 0', fontSize: '20px', fontWeight: 800 }}>
                {letter.name} {isDone && '✅'}
              </h2>
            </div>
            <button
              onClick={() => speakText(letter.name, 'id-ID')}
              className="btn-3d btn-teal"
              style={{ padding: '9px 14px', fontSize: '13px' }}
            >
              <Volume2 size={16} /> Bunyi
            </button>
          </div>

          {/* Harakat Row */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px', marginBottom: '14px' }}>
            {[
              { label: 'Fathah', val: letter.fathah },
              { label: 'Kasrah', val: letter.kasrah },
              { label: 'Dhammah', val: letter.dhammah },
            ].map((h) => (
              <button
                key={h.label}
                onClick={() => speakText(h.val, 'ar-SA')}
                style={{
                  background: 'var(--mint-soft)',
                  border: '1.5px solid var(--line)',
                  borderRadius: '14px',
                  padding: '8px',
                  cursor: 'pointer',
                  textAlign: 'center',
                }}
              >
                <div style={{ fontSize: '10px', fontWeight: 700, color: 'var(--muted)' }}>{h.label}</div>
                <div className="arabic-text" style={{ fontSize: '18px', fontWeight: 700, color: 'var(--ink)' }}>
                  {h.val}
                </div>
              </button>
            ))}
          </div>

          {/* Tracing Canvas */}
          <div style={{ marginBottom: '10px' }}>
            <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--tealtua)', marginBottom: '6px' }}>
              ✍️ Latihan Menulis: {letter.strokeTip}
            </div>
            <canvas
              ref={canvasRef}
              width={320}
              height={170}
              onMouseDown={startDraw}
              onMouseMove={moveDraw}
              onMouseUp={endDraw}
              onMouseLeave={endDraw}
              onTouchStart={startDraw}
              onTouchMove={moveDraw}
              onTouchEnd={endDraw}
              style={{
                width: '100%',
                height: '170px',
                background: '#FAFFFE',
                border: '2px dashed var(--teal)',
                borderRadius: '16px',
                touchAction: 'none',
                cursor: 'crosshair',
              }}
            />
          </div>

          <div style={{ display: 'flex', gap: '8px' }}>
            <button onClick={clearCanvas} className="btn-3d btn-mint" style={{ padding: '10px 14px' }}>
              <Eraser size={16} /> Hapus
            </button>
            <button
              onClick={() => {
                playSuccessSound();
                onCompleteHuruf(letter.id);
              }}
              className="btn-3d btn-gold"
              style={{ flex: 1, padding: '10px' }}
            >
              <CheckCircle2 size={16} /> {isDone ? 'Sudah Bisa!' : 'Selesai Menulis (+2 ⭐)'}
            </button>
          </div>
        </div>

        {/* 29 Hijaiyah Grid */}
        <h3 style={{ margin: '0 0 10px', fontSize: '14px', fontWeight: 800 }}>Pilih Huruf Hijaiyah</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '8px', direction: 'rtl' }}>
          {HIJAIYAH_LETTERS.map((h, i) => {
            const active = i === selectedIdx;
            const done = profile.completedHuruf.includes(h.id);
            return (
              <button
                key={h.id}
                onClick={() => {
                  playTapSound();
                  setSelectedIdx(i);
                }}
                style={{
                  padding: '10px 4px',
                  borderRadius: '14px',
                  border: active ? '2px solid var(--teal)' : '1.5px solid var(--line)',
                  background: active ? 'var(--teal)' : done ? '#ECFDF5' : 'white',
                  color: active ? 'white' : 'var(--ink)',
                  cursor: 'pointer',
                  textAlign: 'center',
                }}
              >
                <div className="arabic-text" style={{ fontSize: '24px', lineHeight: 1.2 }}>
                  {h.char}
                </div>
                <div style={{ fontSize: '10px', fontWeight: 700, direction: 'ltr' }}>{h.name}</div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
