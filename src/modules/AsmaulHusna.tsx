import { useState, useMemo } from 'react';
import { Search, Volume2 } from 'lucide-react';
import { ASMAUL_HUSNA } from '../data/asmaulHusna';
import type { ChildProfile } from '../types';
import { ModuleHeader } from '../components/ModuleHeader';
import { speakText } from '../utils/audio';

interface AsmaulHusnaProps {
  profile: ChildProfile;
  onBack: () => void;
  onCompleteAsmaul: (num: number) => void;
}

export function AsmaulHusna({ profile, onBack, onCompleteAsmaul }: AsmaulHusnaProps) {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ASMAUL_HUSNA;
    return ASMAUL_HUSNA.filter(
      (a) =>
        a.latin.toLowerCase().includes(q) ||
        a.meaning.toLowerCase().includes(q) ||
        String(a.number) === q
    );
  }, [query]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
      <ModuleHeader
        title="Asmaul Husna"
        subtitle="99 Nama Allah yang Indah & artinya"
        stars={profile.stars}
        onBack={onBack}
      />

      <div style={{ padding: '16px', flex: 1 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            background: 'var(--mint-soft)',
            border: '1.5px solid var(--line)',
            borderRadius: '14px',
            padding: '10px 12px',
            marginBottom: '12px',
          }}
        >
          <Search size={18} color="var(--muted)" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari nama Allah atau artinya..."
            style={{
              border: 'none',
              background: 'transparent',
              outline: 'none',
              width: '100%',
              fontFamily: 'Lexend, sans-serif',
              fontSize: '14px',
            }}
          />
        </div>

        <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--muted)', marginBottom: '10px' }}>
          Ketuk kartu untuk mendengar & menandai sudah dipelajari ({profile.completedAsmaul.length}/99)
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' }}>
          {filtered.map((item) => {
            const done = profile.completedAsmaul.includes(item.number);
            return (
              <button
                key={item.number}
                onClick={() => {
                  speakText(item.arabic, 'ar-SA');
                  onCompleteAsmaul(item.number);
                }}
                className="card-soft"
                style={{
                  padding: '12px',
                  textAlign: 'center',
                  cursor: 'pointer',
                  borderColor: done ? 'var(--teal)' : 'var(--line)',
                  background: done ? '#F3FAF8' : 'white',
                  position: 'relative',
                }}
              >
                <span
                  style={{
                    position: 'absolute',
                    top: '8px',
                    left: '8px',
                    fontSize: '10px',
                    fontWeight: 800,
                    background: 'var(--mint)',
                    color: 'var(--tealtua)',
                    borderRadius: '999px',
                    padding: '2px 7px',
                  }}
                >
                  {item.number}
                </span>
                <Volume2 size={14} color="var(--teal)" style={{ position: 'absolute', top: '9px', right: '9px' }} />
                <div className="arabic-text" style={{ fontSize: '25px', fontWeight: 700, marginTop: '10px', color: 'var(--ink)' }}>
                  {item.arabic}
                </div>
                <div style={{ fontWeight: 800, fontSize: '13.5px', color: 'var(--teal)' }}>{item.latin}</div>
                <div style={{ fontSize: '11.5px', color: 'var(--muted)', lineHeight: 1.3 }}>{item.meaning}</div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
