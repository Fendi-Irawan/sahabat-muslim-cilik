import { ArrowLeft, Star } from 'lucide-react';
import { playTapSound } from '../utils/audio';

interface ModuleHeaderProps {
  title: string;
  subtitle?: string;
  stars: number;
  onBack: () => void;
}

export function ModuleHeader({ title, subtitle, stars, onBack }: ModuleHeaderProps) {
  return (
    <header
      className="no-print"
      style={{
        background: 'linear-gradient(135deg, var(--teal) 0%, var(--tealtua) 100%)',
        color: 'white',
        padding: '14px 16px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '12px',
        position: 'sticky',
        top: 0,
        zIndex: 20,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
        <button
          onClick={() => {
            playTapSound();
            onBack();
          }}
          aria-label="Kembali"
          style={{
            background: 'rgba(255,255,255,0.16)',
            border: '1px solid rgba(255,255,255,0.25)',
            color: 'white',
            borderRadius: '12px',
            width: '38px',
            height: '38px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            flexShrink: 0,
          }}
        >
          <ArrowLeft size={20} />
        </button>
        <div style={{ minWidth: 0 }}>
          <h1 style={{ margin: 0, fontSize: '17px', fontWeight: 800, lineHeight: 1.2 }}>
            {title}
          </h1>
          {subtitle && (
            <p style={{ margin: '2px 0 0', fontSize: '12px', opacity: 0.88, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {subtitle}
            </p>
          )}
        </div>
      </div>

      <div
        style={{
          background: 'rgba(255, 201, 60, 0.2)',
          border: '1.5px solid var(--emas)',
          borderRadius: '999px',
          padding: '5px 12px',
          display: 'flex',
          alignItems: 'center',
          gap: '5px',
          fontWeight: 700,
          fontSize: '14px',
          color: '#FFE699',
          flexShrink: 0,
        }}
      >
        <Star size={16} fill="#FFC93C" color="#FFC93C" />
        <span>{stars}</span>
      </div>
    </header>
  );
}
