import { ANIMAS_BY_ID } from '../data/animas';
import { HEROES_BY_ID } from '../data/heroes';
import { EMPTY_BOARD, EMPTY_HEROES } from './presets';

const EMPTY_TOKEN = '_';

export function teamToSearch(heroIds, boardIds) {
  const params = new URLSearchParams();
  params.set('e', heroIds.map((id) => id || EMPTY_TOKEN).join('.'));
  params.set('a', boardIds.map((id) => id || EMPTY_TOKEN).join('.'));
  return `?${params.toString()}`;
}

export function parseTeam(search) {
  const params = new URLSearchParams(search);
  const heroParam = params.get('e');
  const animaParam = params.get('a');
  if (!heroParam && !animaParam) return null;

  const heroIds = [...EMPTY_HEROES];
  const boardIds = [...EMPTY_BOARD];

  if (heroParam) {
    const parsed = heroParam
      .split('.')
      .slice(0, 3)
      .map((id) => (id && id !== EMPTY_TOKEN && HEROES_BY_ID[id] ? id : null));
    parsed.forEach((id, index) => {
      heroIds[index] = id;
    });
  }

  if (animaParam) {
    const parsed = animaParam
      .split('.')
      .slice(0, 8)
      .map((id) => (id && id !== EMPTY_TOKEN && ANIMAS_BY_ID[id] ? id : null));
    parsed.forEach((id, index) => {
      boardIds[index] = id;
    });
  }

  return { heroIds, boardIds };
}

export function teamToShareUrl(heroIds, boardIds) {
  const base = `${window.location.origin}${window.location.pathname}`;
  return `${base}${teamToSearch(heroIds, boardIds)}`;
}

export function formatNumber(value) {
  return new Intl.NumberFormat('pt-BR').format(value);
}
