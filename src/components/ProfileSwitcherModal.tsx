import { useState } from 'react';
import { X, Plus, Trash2, Check } from 'lucide-react';
import type { ChildProfile } from '../types';
import { AVATAR_OPTIONS } from '../store/useAppStore';
import { playTapSound, playSuccessSound } from '../utils/audio';

interface ProfileSwitcherModalProps {
  profiles: ChildProfile[];
  activeProfileId: string;
  onSelect: (id: string) => void;
  onAdd: (name: string, age: number, avatar: string) => void;
  onDelete: (id: string) => void;
  onClose: () => void;
}

export function ProfileSwitcherModal({
  profiles,
  activeProfileId,
  onSelect,
  onAdd,
  onDelete,
  onClose,
}: ProfileSwitcherModalProps) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [name, setName] = useState('');
  const [age, setAge] = useState(6);
  const [avatar, setAvatar] = useState(AVATAR_OPTIONS[0]);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    playSuccessSound();
    onAdd(name.trim(), age, avatar);
    setName('');
    setShowAddForm(false);
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(20, 48, 46, 0.55)',
        backdropFilter: 'blur(3px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
        zIndex: 50,
      }}
      onClick={onClose}
    >
      <div
        className="animate-pop"
        onClick={(e) => e.stopPropagation()}
        style={{
          background: 'white',
          borderRadius: '24px',
          width: '100%',
          maxWidth: '420px',
          padding: '20px',
          border: '2px solid var(--line)',
          boxShadow: '0 20px 50px rgba(4, 90, 84, 0.2)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
          <div>
            <h2 style={{ margin: 0, fontSize: '18px', fontWeight: 800, color: 'var(--ink)' }}>
              Profil Anak ({profiles.length}/5)
            </h2>
            <p style={{ margin: '2px 0 0', fontSize: '12px', color: 'var(--muted)' }}>
              Progres & bintang tersimpan terpisah untuk tiap anak
            </p>
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'var(--mint)',
              border: 'none',
              borderRadius: '10px',
              width: '34px',
              height: '34px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: 'var(--ink)',
            }}
          >
            <X size={18} />
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '14px' }}>
          {profiles.map((p) => {
            const isActive = p.id === activeProfileId;
            return (
              <div
                key={p.id}
                onClick={() => {
                  playTapSound();
                  onSelect(p.id);
                  onClose();
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '12px 14px',
                  borderRadius: '16px',
                  border: isActive ? '2px solid var(--teal)' : '2px solid var(--line)',
                  background: isActive ? 'var(--mint)' : 'white',
                  cursor: 'pointer',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span style={{ fontSize: '28px' }}>{p.avatar}</span>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '15px', color: 'var(--ink)' }}>
                      {p.name}
                    </div>
                    <div style={{ fontSize: '12px', color: 'var(--muted)' }}>
                      Usia {p.age} th · ⭐ {p.stars} Bintang
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  {isActive && (
                    <span
                      style={{
                        background: 'var(--teal)',
                        color: 'white',
                        borderRadius: '999px',
                        padding: '4px 8px',
                        fontSize: '11px',
                        fontWeight: 700,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                      }}
                    >
                      <Check size={12} /> Aktif
                    </span>
                  )}
                  {profiles.length > 1 && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onDelete(p.id);
                      }}
                      title="Hapus profil"
                      style={{
                        background: '#FEE2E2',
                        border: 'none',
                        color: '#DC2626',
                        borderRadius: '8px',
                        width: '30px',
                        height: '30px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                      }}
                    >
                      <Trash2 size={15} />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {showAddForm ? (
          <form onSubmit={handleCreate} style={{ background: 'var(--mint-soft)', padding: '14px', borderRadius: '16px', border: '1.5px solid var(--line)' }}>
            <div style={{ marginBottom: '10px' }}>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, marginBottom: '4px' }}>
                Nama Anak
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Contoh: Yusuf"
                maxLength={20}
                required
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  borderRadius: '12px',
                  border: '1.5px solid var(--line)',
                  fontFamily: 'Lexend, sans-serif',
                  fontSize: '14px',
                }}
              />
            </div>

            <div style={{ marginBottom: '10px' }}>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, marginBottom: '4px' }}>
                Usia: {age} tahun
              </label>
              <input
                type="range"
                min={3}
                max={12}
                value={age}
                onChange={(e) => setAge(Number(e.target.value))}
                style={{ width: '100%', accentColor: 'var(--teal)' }}
              />
            </div>

            <div style={{ marginBottom: '12px' }}>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, marginBottom: '6px' }}>
                Pilih Avatar
              </label>
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                {AVATAR_OPTIONS.map((av) => (
                  <button
                    type="button"
                    key={av}
                    onClick={() => setAvatar(av)}
                    style={{
                      fontSize: '22px',
                      width: '40px',
                      height: '40px',
                      borderRadius: '12px',
                      border: avatar === av ? '2px solid var(--teal)' : '1.5px solid var(--line)',
                      background: avatar === av ? 'var(--mint)' : 'white',
                      cursor: 'pointer',
                    }}
                  >
                    {av}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', gap: '8px' }}>
              <button type="submit" className="btn-3d btn-teal" style={{ flex: 1, padding: '10px' }}>
                Simpan Profil
              </button>
              <button
                type="button"
                className="btn-3d btn-mint"
                onClick={() => setShowAddForm(false)}
                style={{ padding: '10px 14px' }}
              >
                Batal
              </button>
            </div>
          </form>
        ) : (
          profiles.length < 5 && (
            <button
              onClick={() => {
                playTapSound();
                setShowAddForm(true);
              }}
              className="btn-3d btn-mint"
              style={{ width: '100%', padding: '12px' }}
            >
              <Plus size={18} /> Tambah Profil Anak
            </button>
          )
        )}
      </div>
    </div>
  );
}
