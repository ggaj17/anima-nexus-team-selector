import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ANIMAS_BY_ID } from './data/animas';
import { HEROES_BY_ID } from './data/heroes';
import { computeTeam } from './lib/team';
import { DEMO_STATE, EMPTY_BOARD, EMPTY_HEROES } from './lib/presets';
import { parseTeam, teamToShareUrl, teamToSearch } from './lib/share';
import { Header } from './components/Header';
import { BuilderPage } from './components/BuilderPage';
import { TierList } from './components/TierList';
import { SynergiesPage } from './components/SynergiesPage';
import { Footer } from './components/Footer';
import { HeroPicker } from './components/HeroPicker';
import { AnimaPicker } from './components/AnimaPicker';
import { DetailModal } from './components/DetailModal';
import { Toast } from './components/Toast';
import './App.css';

const STORAGE_KEY = 'nexus-forge-team-v1';

async function copyText(value) {
  try {
    await navigator.clipboard.writeText(value);
    return true;
  } catch {
    // Fall through to the selection-based fallback for browsers without clipboard permission.
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = value;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const copied = document.execCommand('copy');
    document.body.removeChild(textarea);
    return copied;
  } catch {
    return false;
  }
}

function normalizeHeroes(input) {
  const seen = new Set();
  return EMPTY_HEROES.map((_, index) => {
    const id = Array.isArray(input) ? input[index] : null;
    if (!id || !HEROES_BY_ID[id] || seen.has(id)) return null;
    seen.add(id);
    return id;
  });
}

function normalizeBoard(input) {
  const seen = new Set();
  return EMPTY_BOARD.map((_, index) => {
    const id = Array.isArray(input) ? input[index] : null;
    if (!id || !ANIMAS_BY_ID[id] || ANIMAS_BY_ID[id].special || seen.has(id)) return null;
    seen.add(id);
    return id;
  });
}

function readInitialState() {
  if (typeof window === 'undefined') {
    return { heroIds: [...DEMO_STATE.heroIds], boardIds: [...DEMO_STATE.boardIds], source: 'demo' };
  }

  const shared = parseTeam(window.location.search);
  if (shared) {
    return {
      heroIds: normalizeHeroes(shared.heroIds),
      boardIds: normalizeBoard(shared.boardIds),
      source: 'shared',
    };
  }

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      if (parsed && (Array.isArray(parsed.heroIds) || Array.isArray(parsed.boardIds))) {
        return {
          heroIds: normalizeHeroes(parsed.heroIds),
          boardIds: normalizeBoard(parsed.boardIds),
          source: 'saved',
        };
      }
    }
  } catch {
    // localStorage can be unavailable in private browsing; fall back to the demo board.
  }

  return { heroIds: [...DEMO_STATE.heroIds], boardIds: [...DEMO_STATE.boardIds], source: 'demo' };
}

export default function App() {
  const [initial] = useState(readInitialState);
  const [page, setPage] = useState(() => {
    if (typeof window === 'undefined') return 'builder';
    if (window.location.hash === '#tier-list' || window.location.hash === '#tiers') return 'tiers';
    if (window.location.hash === '#synergies' || window.location.hash === '#sinergias') return 'synergies';
    return 'builder';
  });
  const [heroIds, setHeroIds] = useState(initial.heroIds);
  const [boardIds, setBoardIds] = useState(initial.boardIds);
  const [isPreset, setIsPreset] = useState(initial.source === 'demo');
  const [heroSlot, setHeroSlot] = useState(null);
  const [animaSlot, setAnimaSlot] = useState(null);
  const [detail, setDetail] = useState(null);
  const [toast, setToast] = useState(null);
  const toastTimer = useRef(null);

  const report = useMemo(() => computeTeam(heroIds, boardIds), [heroIds, boardIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ heroIds, boardIds }));
    } catch {
      // Persisting the build is a convenience; the builder still works without it.
    }
  }, [heroIds, boardIds]);

  useEffect(
    () => () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current);
    },
    [],
  );

  const notify = useCallback((message) => {
    setToast(message);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 3400);
  }, []);

  const changePage = useCallback((nextPage) => {
    setPage(nextPage);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      const hashes = { builder: '#builder', tiers: '#tier-list', synergies: '#synergies' };
      window.history.replaceState(null, '', hashes[nextPage] || '#builder');
    }
  }, []);

  const closeHeroPicker = useCallback(() => setHeroSlot(null), []);
  const closeAnimaPicker = useCallback(() => setAnimaSlot(null), []);
  const closeDetail = useCallback(() => setDetail(null), []);

  const openHeroPicker = useCallback((slot) => {
    setHeroSlot(slot);
    setAnimaSlot(null);
  }, []);

  const openAnimaPicker = useCallback((slot) => {
    setAnimaSlot(slot);
    setHeroSlot(null);
  }, []);

  const selectHero = (heroId) => {
    if (heroSlot === null) return;
    setHeroIds((previous) => {
      const next = [...previous];
      const existing = next.indexOf(heroId);
      if (existing !== -1) next[existing] = null;
      next[heroSlot] = heroId;
      return next;
    });
    setIsPreset(false);
    setHeroSlot(null);
    notify(`${HEROES_BY_ID[heroId].name} convocado(a) para a ressonância.`);
  };

  const removeHero = (index) => {
    const hero = HEROES_BY_ID[heroIds[index]];
    setHeroIds((previous) => previous.map((id, slot) => (slot === index ? null : id)));
    setIsPreset(false);
    if (hero) notify(`${hero.name} removido(a) do time.`);
  };

  const selectAnima = (animaId) => {
    if (animaSlot === null) return;
    setBoardIds((previous) => {
      const next = [...previous];
      const existing = next.indexOf(animaId);
      if (existing !== -1) next[existing] = null;
      next[animaSlot] = animaId;
      return next;
    });
    setIsPreset(false);
    setAnimaSlot(null);
    notify(`${ANIMAS_BY_ID[animaId].name} entrou no campo de Nexus.`);
  };

  const removeAnima = (index) => {
    const anima = ANIMAS_BY_ID[boardIds[index]];
    setBoardIds((previous) => previous.map((id, slot) => (slot === index ? null : id)));
    setIsPreset(false);
    if (anima) notify(`${anima.name} deixou o campo.`);
  };

  const moveAnima = (from, to) => {
    setBoardIds((previous) => {
      const next = [...previous];
      [next[from], next[to]] = [next[to], next[from]];
      return next;
    });
    setIsPreset(false);
  };

  const loadDemo = () => {
    setHeroIds([...DEMO_STATE.heroIds]);
    setBoardIds([...DEMO_STATE.boardIds]);
    setIsPreset(true);
    notify('Composição "Espelhos de Iia" carregada.');
  };

  const clearTeam = () => {
    setHeroIds([...EMPTY_HEROES]);
    setBoardIds([...EMPTY_BOARD]);
    setIsPreset(false);
    notify('Bancada limpa. Hora de forjar um novo Nexus.');
  };

  const handleShare = async () => {
    const url = teamToShareUrl(heroIds, boardIds);
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', teamToSearch(heroIds, boardIds));
    }
    const copied = await copyText(url);
    if (copied) {
      notify(report.complete ? 'Link do time copiado. Compartilhe o Nexus!' : 'Link do rascunho copiado. Ainda faltam peças!');
    } else {
      window.prompt('Copie o link do seu time:', url);
    }
  };

  const openDetail = useCallback((type, id) => {
    setDetail({ type, id });
  }, []);

  const useUnit = (type, id) => {
    if (type === 'hero') {
      if (heroIds.includes(id)) {
        changePage('builder');
        closeDetail();
        notify(`${HEROES_BY_ID[id].name} já está na sua ressonância.`);
        return;
      }
      const slot = heroIds.findIndex((heroId) => !heroId);
      if (slot === -1) {
        notify('Os 3 Eidos já estão definidos. Remova um para escalar esta ficha.');
        return;
      }
      setHeroIds((previous) => previous.map((heroId, index) => (index === slot ? id : heroId)));
      setIsPreset(false);
      closeDetail();
      changePage('builder');
      notify(`${HEROES_BY_ID[id].name} adicionado(a) ao slot 0${slot + 1}.`);
      return;
    }

    const selectedAnima = ANIMAS_BY_ID[id];
    if (selectedAnima.special) {
      notify(`${selectedAnima.name} é uma unidade especial e não pode ser escalada no builder.`);
      return;
    }
    if (boardIds.includes(id)) {
      changePage('builder');
      closeDetail();
      notify(`${ANIMAS_BY_ID[id].name} já está em campo.`);
      return;
    }
    const slot = boardIds.findIndex((animaId) => !animaId);
    if (slot === -1) {
      notify('Os 8 slots de Animas já estão ocupados. Remova um para escalar esta ficha.');
      return;
    }
    setBoardIds((previous) => previous.map((animaId, index) => (index === slot ? id : animaId)));
    setIsPreset(false);
    closeDetail();
    changePage('builder');
    notify(`${ANIMAS_BY_ID[id].name} adicionado(a) ao slot 0${slot + 1}.`);
  };

  return (
    <div className="app-shell">
      <div className="app-atmosphere" aria-hidden="true">
        <span className="atmosphere-blob atmosphere-blob-a" />
        <span className="atmosphere-blob atmosphere-blob-b" />
        <span className="atmosphere-blob atmosphere-blob-c" />
        <span className="atmosphere-grid" />
      </div>

      <Header page={page} onPageChange={changePage} onShare={handleShare} complete={report.complete} />

      <main className="page-shell">
        <div className="page-transition" key={page}>
          {page === 'builder' ? (
            <BuilderPage
              heroIds={heroIds}
              boardIds={boardIds}
              report={report}
              isPreset={isPreset}
              onOpenHeroPicker={openHeroPicker}
              onRemoveHero={removeHero}
              onOpenAnimaPicker={openAnimaPicker}
              onRemoveAnima={removeAnima}
              onMoveAnima={moveAnima}
              onOpenDetail={openDetail}
              onLoadDemo={loadDemo}
              onClear={clearTeam}
              onShare={handleShare}
            />
          ) : page === 'tiers' ? (
            <TierList onOpenDetail={openDetail} />
          ) : (
            <SynergiesPage boardIds={boardIds} />
          )}
        </div>
      </main>

      <Footer />

      {heroSlot !== null && (
        <HeroPicker
          open
          slot={heroSlot}
          heroIds={heroIds}
          onClose={closeHeroPicker}
          onSelect={selectHero}
        />
      )}
      {animaSlot !== null && (
        <AnimaPicker
          open
          slot={animaSlot}
          boardIds={boardIds}
          onClose={closeAnimaPicker}
          onSelect={selectAnima}
        />
      )}
      {detail && (
        <DetailModal
          detail={detail}
          onClose={closeDetail}
          onNavigate={openDetail}
          onUse={useUnit}
        />
      )}
      <Toast message={toast} onClose={() => setToast(null)} />
    </div>
  );
}
