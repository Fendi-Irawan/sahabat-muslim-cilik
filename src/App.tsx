import { useState } from 'react';
import type { ViewState } from './types';
import { useAppStore } from './store/useAppStore';
import { HubView } from './components/HubView';
import { IslamicBackground } from './components/IslamicBackground';
import { ProfileSwitcherModal } from './components/ProfileSwitcherModal';
import { CertificateView } from './components/CertificateView';
import { ParentView } from './components/ParentView';
import { TamanHafalan } from './modules/TamanHafalan';
import { KenalHuruf } from './modules/KenalHuruf';
import { TajwidCeria } from './modules/TajwidCeria';
import { AyoShalat } from './modules/AyoShalat';
import { DoaHarianku } from './modules/DoaHarianku';
import { Adabku } from './modules/Adabku';
import { SirahAdventure } from './modules/SirahAdventure';
import { AsmaulHusna } from './modules/AsmaulHusna';
import { KosakataArab } from './modules/KosakataArab';

export function App() {
  const {
    profiles,
    activeProfile,
    switchProfile,
    addProfile,
    deleteProfile,
    markItemCompleted,
    markAsmaulCompleted,
    toggleMurojaahToday,
    addVoiceSubmission,
    updateVoiceStatus,
  } = useAppStore();

  const [view, setView] = useState<ViewState>({ type: 'hub' });
  const [showProfileModal, setShowProfileModal] = useState(false);

  const goHome = () => setView({ type: 'hub' });

  return (
    <>
      <IslamicBackground />
      <div className="app-shell">
      {view.type === 'hub' && (
        <HubView
          profile={activeProfile}
          onOpenModule={(moduleId) => setView({ type: 'module', moduleId })}
          onOpenProfileModal={() => setShowProfileModal(true)}
          onOpenCertificate={() => setView({ type: 'certificate' })}
          onOpenParent={() => setView({ type: 'parent' })}
        />
      )}

      {view.type === 'certificate' && (
        <CertificateView profile={activeProfile} onBack={goHome} />
      )}

      {view.type === 'parent' && (
        <ParentView
          profile={activeProfile}
          onBack={goHome}
          onUpdateVoiceStatus={updateVoiceStatus}
        />
      )}

      {view.type === 'module' && view.moduleId === 'taman-hafalan' && (
        <TamanHafalan
          profile={activeProfile}
          onBack={goHome}
          onCompleteSurah={(id) => markItemCompleted('completedSurahs', id, 5)}
          onToggleMurojaah={toggleMurojaahToday}
          onAddVoice={addVoiceSubmission}
        />
      )}

      {view.type === 'module' && view.moduleId === 'kenal-huruf' && (
        <KenalHuruf
          profile={activeProfile}
          onBack={goHome}
          onCompleteHuruf={(id) => markItemCompleted('completedHuruf', id, 2)}
        />
      )}

      {view.type === 'module' && view.moduleId === 'tajwid-ceria' && (
        <TajwidCeria
          profile={activeProfile}
          onBack={goHome}
          onCompleteTajwid={(id) => markItemCompleted('completedTajwid', id, 3)}
        />
      )}

      {view.type === 'module' && view.moduleId === 'ayo-shalat' && (
        <AyoShalat
          profile={activeProfile}
          onBack={goHome}
          onCompleteStep={(id) => markItemCompleted('completedShalat', id, 2)}
        />
      )}

      {view.type === 'module' && view.moduleId === 'doa-harianku' && (
        <DoaHarianku
          profile={activeProfile}
          onBack={goHome}
          onCompleteDoa={(id) => markItemCompleted('completedDoa', id, 3)}
        />
      )}

      {view.type === 'module' && view.moduleId === 'adabku' && (
        <Adabku
          profile={activeProfile}
          onBack={goHome}
          onCompleteAdab={(id) => markItemCompleted('completedAdab', id, 3)}
        />
      )}

      {view.type === 'module' && view.moduleId === 'sirah-adventure' && (
        <SirahAdventure
          profile={activeProfile}
          onBack={goHome}
          onCompleteSirah={(id) => markItemCompleted('completedSirah', id, 4)}
        />
      )}

      {view.type === 'module' && view.moduleId === 'asmaul-husna' && (
        <AsmaulHusna
          profile={activeProfile}
          onBack={goHome}
          onCompleteAsmaul={(num) => markAsmaulCompleted(num, 1)}
        />
      )}

      {view.type === 'module' && view.moduleId === 'kosakata-arab' && (
        <KosakataArab
          profile={activeProfile}
          onBack={goHome}
          onCompleteWord={(id) => markItemCompleted('completedKosakata', id, 2)}
        />
      )}

      {showProfileModal && (
        <ProfileSwitcherModal
          profiles={profiles}
          activeProfileId={activeProfile.id}
          onSelect={switchProfile}
          onAdd={addProfile}
          onDelete={deleteProfile}
          onClose={() => setShowProfileModal(false)}
        />
      )}
      </div>
    </>
  );
}

export default App;
