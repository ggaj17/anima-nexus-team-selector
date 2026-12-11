import { ANIMAS, ANIMAS_BY_ID } from '../data/animas';
import { HEROES_BY_ID } from '../data/heroes';
import { ASPECTS } from '../data/aspects';
import { TRAITS } from '../data/traits';

export const TIER_ORDER = ['S+', 'S', 'A', 'B', 'C'];

export const TIER_META = {
  'S+': { name: 'Nexus', color: '#ffe38a', note: 'Define o meta' },
  S: { name: 'Meta', color: '#ff8a5c', note: 'Sempre forte' },
  A: { name: 'Forte', color: '#c9a7ff', note: 'Ótima escolha' },
  B: { name: 'Viável', color: '#86d8ff', note: 'Precisa de suporte' },
  C: { name: 'Situacional', color: '#9ca3af', note: 'Composições específicas' },
};

const TRAIT_BASE = {
  shooter: { hp: 880, atk: 88, armor: 22, mr: 30, as: 0.66, range: 4, mana: 80 },
  strategist: { hp: 890, atk: 50, armor: 22, mr: 46, as: 0.6, range: 3, mana: 100 },
  explorer: { hp: 990, atk: 72, armor: 28, mr: 32, as: 0.75, range: 2, mana: 70 },
  protector: { hp: 1540, atk: 62, armor: 58, mr: 54, as: 0.55, range: 1, mana: 80 },
  mascot: { hp: 1080, atk: 52, armor: 30, mr: 40, as: 0.6, range: 3, mana: 80 },
};

const RARITY_SCALE = { 1: 0.8, 2: 0.86, 3: 0.92, 4: 1.06, 5: 1.24 };

const hash = (value) => {
  let h = 0;
  for (let i = 0; i < value.length; i += 1) h = (h * 31 + value.charCodeAt(i)) >>> 0;
  return h;
};

export function getAnimaStats(anima) {
  const base = TRAIT_BASE[anima.trait];
  const rarity = RARITY_SCALE[anima.rarity] ?? 1;
  const variance = 0.94 + (hash(anima.id) % 13) / 100;
  const scale = rarity * variance;

  return {
    hp: Math.round((base.hp * scale) / 10) * 10,
    atk: Math.round(base.atk * scale * 10) / 10,
    armor: Math.round(base.armor * rarity),
    mr: Math.round(base.mr * rarity),
    as: Math.round(base.as * (0.94 + (hash(anima.name) % 9) / 100) * 100) / 100,
    range: base.range,
    mana: base.mana,
    cost: anima.rarity,
    position: TRAITS[anima.trait].position,
  };
}

export const ASPECT_POOL = ANIMAS.reduce((acc, anima) => {
  if (!anima.special) acc[anima.aspect] = (acc[anima.aspect] || 0) + 1;
  return acc;
}, {});

export function getAvailableTiers(tiers, poolSize) {
  return tiers.filter((tier) => tier.count <= poolSize);
}

function buildGroups(units, key, catalog, pool) {
  const buckets = new Map();

  units.forEach((unit) => {
    const groupKey = unit[key];
    if (!buckets.has(groupKey)) buckets.set(groupKey, []);
    buckets.get(groupKey).push(unit);
  });

  return [...buckets.entries()]
    .map(([groupKey, groupUnits]) => {
      const data = catalog[groupKey];
      const count = groupUnits.length;
      const groupPool = pool[groupKey] || count;
      const availableTiers = getAvailableTiers(data.tiers, groupPool);
      const activeTier = [...availableTiers].reverse().find((tier) => tier.count <= count) || null;
      const nextTier = availableTiers.find((tier) => tier.count > count) || null;
      const maxTier = availableTiers[availableTiers.length - 1] || data.tiers[0];
      const tierIndex = activeTier ? availableTiers.indexOf(activeTier) : -1;

      return {
        key: groupKey,
        data,
        units: groupUnits,
        count,
        activeTier,
        nextTier,
        availableTiers,
        maxTier,
        tierIndex,
        fullyActive: Boolean(activeTier && activeTier === maxTier),
        progress: Math.min(100, Math.round((count / Math.max(1, nextTier?.count || maxTier?.count || 1)) * 100)),
      };
    })
    .sort((a, b) => {
      if (Boolean(b.activeTier) !== Boolean(a.activeTier)) return b.activeTier ? 1 : -1;
      if (b.tierIndex !== a.tierIndex) return b.tierIndex - a.tierIndex;
      if (b.count !== a.count) return b.count - a.count;
      return a.data.name.localeCompare(b.data.name);
    });
}

export function computeTeam(heroIds, boardIds) {
  const heroes = heroIds.map((id) => (id ? HEROES_BY_ID[id] : null)).filter(Boolean);
  const units = boardIds.map((id) => (id ? ANIMAS_BY_ID[id] : null)).filter(Boolean);
  const stats = units.map((unit) => ({ ...getAnimaStats(unit), unit }));
  const aspectGroups = buildGroups(units, 'aspect', ASPECTS, ASPECT_POOL);
  const roleGroups = Object.values(TRAITS)
    .map((data) => {
      const roleUnits = units.filter((unit) => unit.trait === data.id);
      return { key: data.id, data, units: roleUnits, count: roleUnits.length };
    })
    .filter((group) => group.count > 0)
    .sort((a, b) => b.count - a.count || a.data.name.localeCompare(b.data.name));

  const activeAspects = aspectGroups.filter((group) => group.activeTier);
  const activeSynergies = activeAspects.length;

  const heroLinks = heroes
    .map((hero) => {
      const companionIds = hero.companionIds?.length ? hero.companionIds : [hero.companionId];
      const anima = units.find((unit) => companionIds.includes(unit.id));
      return anima ? { hero, anima, companionIds } : null;
    })
    .filter(Boolean);

  const resonances = heroes.filter((hero) =>
    aspectGroups.some((group) => group.key === hero.aspect && group.activeTier),
  );

  const front = units.filter((unit) => TRAITS[unit.trait].position === 'front').length;
  const back = units.filter((unit) => TRAITS[unit.trait].position === 'back').length;
  const flex = units.filter((unit) => TRAITS[unit.trait].position === 'flex').length;

  const outOfPosition = boardIds.reduce((total, id, index) => {
    if (!id) return total;
    const unit = ANIMAS_BY_ID[id];
    const position = TRAITS[unit.trait].position;
    const row = index < 4 ? 'front' : 'back';
    if (position === 'flex') return total;
    return position === row ? total : total + 1;
  }, 0);

  const totalHp = stats.reduce((sum, item) => sum + item.hp, 0);
  const totalAtk = stats.reduce((sum, item) => sum + item.atk, 0);
  const totalCost = stats.reduce((sum, item) => sum + item.cost, 0);
  const avgArmor = stats.length ? Math.round(stats.reduce((sum, item) => sum + item.armor, 0) / stats.length) : 0;
  const avgMr = stats.length ? Math.round(stats.reduce((sum, item) => sum + item.mr, 0) / stats.length) : 0;

  const physical = units.filter((unit) => unit.trait === 'shooter').length;
  const magic = units.filter((unit) => unit.trait === 'strategist').length;
  const support = units.filter((unit) => ['protector', 'mascot', 'explorer'].includes(unit.trait)).length;

  const hasProtector = units.some((unit) => unit.trait === 'protector');
  const hasSustain = units.some((unit) => ['mascot', 'protector'].includes(unit.trait));

  const warnings = [];
  if (heroes.length < 3) warnings.push({ type: 'neutral', text: `Faltam ${3 - heroes.length} Eido(s) para fechar a ressonância.` });
  if (units.length < 8) warnings.push({ type: 'neutral', text: `Faltam ${8 - units.length} Anima(s) no campo de batalha.` });
  if (units.length > 0 && !hasProtector) warnings.push({ type: 'danger', text: 'Sem Protetor: sua linha de frente pode ruir rápido.' });
  if (units.length > 0 && !hasSustain) warnings.push({ type: 'danger', text: 'Sem cura ou escudo: nenhuma fonte de sustentação no time.' });
  if (outOfPosition > 0) warnings.push({ type: 'warn', text: `${outOfPosition} unidade(s) fora da posição ideal.` });
  if (units.length >= 4 && activeAspects.length === 0) warnings.push({ type: 'warn', text: 'Nenhuma sinergia de Aspecto ativa ainda.' });
  if (heroes.length === 3 && heroLinks.length < 3) warnings.push({ type: 'neutral', text: `${3 - heroLinks.length} vínculo(s) de Eido inativo(s): coloque os companheiros em campo.` });

  const balance = (hasProtector ? 4 : 0) + (hasSustain ? 4 : 0) + (front > 0 && back > 0 ? 3 : 0) + (outOfPosition === 0 ? 2 : 0);
  const basePower = heroes.length * 3 + units.length * 4;
  const synergyPower = activeAspects.length * 7;
  const linkPower = heroLinks.length * 3 + resonances.length * 2;
  const power = Math.max(
    0,
    Math.min(
      100,
      Math.round(basePower + synergyPower * 0.8 + linkPower + (units.length === 8 && heroes.length === 3 ? balance : 0)),
    ),
  );

  const dominantAspect = [...aspectGroups].sort((a, b) => b.count - a.count)[0] || null;
  const complete = heroes.length === 3 && units.length === 8;

  return {
    heroes,
    units,
    stats,
    aspectGroups,
    roleGroups,
    activeAspects,
    activeSynergies,
    heroLinks,
    resonances,
    front,
    back,
    flex,
    outOfPosition,
    totalHp,
    totalAtk,
    totalCost,
    avgArmor,
    avgMr,
    physical,
    magic,
    support,
    hasProtector,
    hasSustain,
    warnings,
    power,
    complete,
    dominantAspect,
  };
}

export function getAspectBreakpoint(group) {
  if (!group) return null;
  return group.activeTier?.count || group.nextTier?.count || null;
}
