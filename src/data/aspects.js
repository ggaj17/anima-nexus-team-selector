export const ASPECTS = {
  reality: {
    id: 'reality',
    name: 'Realidade',
    en: 'Reality',
    color: '#5ee7ff',
    color2: '#2563eb',
    icon: 'Sparkles',
    lore: 'A verdade se dobra diante daquele que observa.',
    effect:
      'Marca inimigos como Devaneadores. Animas da Realidade causam dano bônus a eles. Quando um Devaneador é derrotado, os Animas da Realidade ganham 1 acúmulo de Distante, que concede +10% de velocidade de ataque por acúmulo.',
    tiers: [
      { count: 2, name: 'Clarividência', desc: '1 Devaneador; +10% de dano bônus contra ele.' },
      { count: 4, name: 'Colapso', desc: '1 Devaneador; +20% de dano bônus contra ele.' },
      { count: 6, name: 'Nexo Absoluto', desc: '2 Devaneadores; +24% de dano bônus contra eles.' },
    ],
  },
  hate: {
    id: 'hate',
    name: 'Ódio',
    en: 'Hate',
    color: '#ff5f8f',
    color2: '#8b1e4b',
    icon: 'Flame',
    lore: 'Toda ferida aberta pelo amor aprende o caminho de volta.',
    effect:
      'Quando um Anima aliado é derrotado, os Animas do Ódio ganham Rancor. Cada ponto de Rancor concede +3% de ATQ.',
    tiers: [
      { count: 3, name: 'Rancor', desc: 'Ganha 4 de Rancor.' },
      { count: 5, name: 'Vingança', desc: 'Ganha 6 de Rancor.' },
    ],
  },
  light: {
    id: 'light',
    name: 'Luz',
    en: 'Light',
    color: '#ffd66b',
    color2: '#b45309',
    icon: 'Sun',
    lore: 'Mesmo a menor centelha atravessa a noite mais longa.',
    effect:
      'Pouco depois do início da batalha, aplica Luz Radiante aos Animas da Luz, concedendo um escudo baseado no ATQ.',
    tiers: [
      { count: 2, name: 'Aurora', desc: 'Ativa após 16s; escudo de 120% do ATQ.' },
      { count: 4, name: 'Julgamento', desc: 'Ativa após 12s; escudo de 200% do ATQ.' },
      { count: 6, name: 'Sol Nascente', desc: 'Ativa após 12s; escudo de 320% do ATQ.' },
    ],
  },
  dark: {
    id: 'dark',
    name: 'Trevas',
    en: 'Dark',
    color: '#a78bfa',
    color2: '#4c1d95',
    icon: 'Moon',
    lore: 'O que se esconde na sombra também aprende a esperar.',
    effect:
      'Durante a preparação, cria várias casas de Manto Umbral. Unidades posicionadas nelas ganham velocidade de ataque depois que a batalha começa.',
    tiers: [
      { count: 3, name: 'Véu', desc: '+22% de velocidade de ataque nas casas de Manto Umbral.' },
      { count: 6, name: 'Abismo', desc: '+44% de velocidade de ataque nas casas de Manto Umbral.' },
    ],
  },
  love: {
    id: 'love',
    name: 'Amor',
    en: 'Love',
    color: '#ff9bd2',
    color2: '#9d174d',
    icon: 'Heart',
    lore: 'Um laço verdadeiro não desaparece: ele muda de forma.',
    effect:
      'Cura e escudo aplicados por Animas aliados são aumentados em 15%. No início da batalha, o Anima de Amor com maior vida máxima se torna o Admirador e desenvolve Paixão: cura e escudo que o Admirador aplica ao alvo da Paixão aumentam em 15%. Esse efeito pode acumular cargas.',
    tiers: [
      { count: 2, name: 'Paixão', desc: '1 Paixão: o aliado com maior ATQ.' },
    ],
  },
  memory: {
    id: 'memory',
    name: 'Memória',
    en: 'Memory',
    color: '#7dd3fc',
    color2: '#0369a1',
    icon: 'Brain',
    lore: 'Lembrar é uma forma silenciosa de nunca perder.',
    effect:
      'Todos os Animas aliados ganham resistência a controle. Quando a habilidade de um Anima de Memória aplica controle, Animas e Eidos aliados ganham 1 acúmulo de Memória Eterna (máximo 10). Cada acúmulo concede 4% de eficácia de controle.',
    tiers: [
      { count: 3, name: 'Eco', desc: '20% de resistência a controle.' },
      { count: 6, name: 'Recordação', desc: '35% de resistência a controle.' },
    ],
  },
  oblivion: {
    id: 'oblivion',
    name: 'Esquecimento',
    en: 'Oblivion',
    color: '#818cf8',
    color2: '#312e81',
    icon: 'EyeOff',
    lore: 'Há nomes que o mundo inteiro esqueceu — menos o vazio.',
    effect:
      'Durante a preparação, cria 1 casa de Água do Letes. O Anima posicionado nela se torna o Esquecido. Na primeira vez que sua vida cai abaixo de 50%, ele se cura ao longo de 2s.',
    tiers: [
      { count: 2, name: 'Apagamento', desc: 'Cura 20% da vida máxima.' },
      { count: 4, name: 'Vazio', desc: 'Cura 40% da vida máxima.' },
    ],
  },
  change: {
    id: 'change',
    name: 'Mudança',
    en: 'Change',
    color: '#5eead4',
    color2: '#0f766e',
    icon: 'Shuffle',
    lore: 'Nada permanece. Nem mesmo aquilo que jurou ser eterno.',
    effect:
      'Quando unidades de qualquer lado são derrotadas, elas se transformam em pequenos animais. Pombo: voa até o inimigo mais próximo e causa dano físico. Coelho: salta até um aliado e concede escudo.',
    tiers: [
      { count: 2, name: 'Metamorfose', desc: '100% de potência do efeito.' },
      { count: 3, name: 'Adaptação', desc: '125% de potência do efeito.' },
      { count: 4, name: 'Transmutação', desc: '150% de potência do efeito.' },
      { count: 5, name: 'Ruptura', desc: '175% de potência do efeito.' },
    ],
  },
  beauty: {
    id: 'beauty',
    name: 'Beleza',
    en: 'Beauty',
    color: '#f0abfc',
    color2: '#a21caf',
    icon: 'Gem',
    lore: 'A beleza é o argumento mais antigo do mundo.',
    effect:
      'No início da batalha e a cada 10s, surge uma Borboleta Etérea que apoia o Anima de Beleza com maior MP que não esteja em Dança das Borboletas. Ele entra no estado até o fim da batalha e ganha um bônus de MP.',
    tiers: [
      { count: 2, name: 'Encanto', desc: 'Bônus de MP: 16%.' },
      { count: 4, name: 'Fascínio', desc: 'Bônus de MP: 32%.' },
    ],
  },
  ugliness: {
    id: 'ugliness',
    name: 'Feiúra',
    en: 'Ugliness',
    color: '#bef264',
    color2: '#4d7c0f',
    icon: 'Skull',
    lore: 'Nem toda monstruosidade deseja ser olhada de perto.',
    effect:
      'Aumenta o ATQ de todos os Animas aliados. Outras habilidades ainda não foram desbloqueadas.',
    tiers: [
      { count: 2, name: 'Repulsa', desc: '+7% de ATQ para todos os aliados.' },
      { count: 3, name: 'Pesadelo', desc: '+14% de ATQ para todos os aliados.' },
    ],
  },
  insatiability: {
    id: 'insatiability',
    name: 'Insaciabilidade',
    en: 'Insatiability',
    color: '#fb923c',
    color2: '#9a3412',
    icon: 'Pizza',
    lore: 'O apetite não termina quando o prato fica vazio.',
    effect:
      'A cada 5s, cada Anima de Insaciabilidade preda o alvo atual, causando Dano Mágico e concedendo um bônus conforme seu Traço. Acumula até 10 vezes. Explorador, Protetor e Mascote: +2% de vida máxima. Atirador: +2% de ATQ. Estrategista: +2% de MP.',
    tiers: [
      { count: 2, name: 'Devorar', desc: '30 de Dano Mágico; 100% de bônus de atributo.' },
      { count: 4, name: 'Fome Eterna', desc: '40 de Dano Mágico; 200% de bônus de atributo.' },
    ],
  },
  satiation: {
    id: 'satiation',
    name: 'Saciedade',
    en: 'Satiation',
    color: '#fcd34d',
    color2: '#b45309',
    icon: 'Cookie',
    lore: 'Saciado, o corpo finalmente se lembra de sonhar.',
    effect:
      'Periodicamente aplica Abundância a todos os Animas de Saciedade. Abundância cura com base na porcentagem da vida perdida.',
    tiers: [
      { count: 2, name: 'Alimento', desc: 'Cura 6% da vida perdida a cada 7s.' },
      { count: 4, name: 'Banquete', desc: 'Cura 8% da vida perdida a cada 5s.' },
      { count: 6, name: 'Fartura', desc: 'Cura 10% da vida perdida a cada 5s.' },
    ],
  },
  competition: {
    id: 'competition',
    name: 'Competição',
    en: 'Competition',
    color: '#f87171',
    color2: '#991b1b',
    icon: 'Swords',
    lore: 'Toda arena tem uma regra: só um nome permanece.',
    effect:
      'Animas de Competição ganham velocidade de ataque e geram pontos para o Marcador de Competição ao causar ou receber dano. Recebem recompensas adicionais em 100, 200, 400 e 999 pontos.',
    tiers: [
      { count: 2, name: 'Arena', desc: '+10% de velocidade de ataque.' },
      { count: 4, name: 'Rivalidade', desc: '+20% de velocidade de ataque.' },
      { count: 7, name: 'Grande Campeonato', desc: '+35% de velocidade de ataque.' },
    ],
  },
  pride: {
    id: 'pride',
    name: 'Orgulho',
    en: 'Pride',
    color: '#c084fc',
    color2: '#6b21a8',
    icon: 'Crown',
    lore: 'A coroa pesa mais quando ninguém mais a sustenta.',
    effect:
      'Quando unidades aliadas atacam inimigos de nível superior ao seu, causam dano bônus. Outras habilidades ainda não foram desbloqueadas.',
    tiers: [
      { count: 2, name: 'Ostentação', desc: '+5% de dano contra inimigos de nível superior.' },
      { count: 3, name: 'Coroa', desc: '+10% de dano contra inimigos de nível superior.' },
    ],
  },
  strength: {
    id: 'strength',
    name: 'Força',
    en: 'Strength',
    color: '#fca5a5',
    color2: '#b91c1c',
    icon: 'Dumbbell',
    lore: 'A força não pede permissão. Ela simplesmente chega.',
    effect:
      'Durante a preparação, cria uma casa de Ermo das Brasas no campo de batalha. O Anima de Força convocado nessa casa se torna o Dominador, enquanto os Animas de Força restantes se tornam seguidores. Todos os Animas de Força ganham um bônus de ATQ, e o bônus ganho pelo Dominador é aumentado adicionalmente em 50%.',
    tiers: [
      { count: 2, name: 'Impacto', desc: '+10% de ATQ para Animas de Força. O Dominador recebe +50% adicional.' },
      { count: 4, name: 'Romper', desc: '+20% de ATQ para Animas de Força. O Dominador recebe +50% adicional.' },
      { count: 6, name: 'Cataclismo', desc: '+30% de ATQ para Animas de Força. O Dominador recebe +50% adicional.' },
    ],
  },
  joy: {
    id: 'joy',
    name: 'Alegria',
    en: 'Joy',
    color: '#facc15',
    color2: '#a16207',
    icon: 'Smile',
    lore: 'A alegria é uma faísca que se recusa a apagar.',
    effect:
      'Animas de Alegria entram no estado Euforia após usar a habilidade pela primeira vez. Quando um Anima de Alegria em Euforia participa de um abate, pode fazer o Anima de Alegria mais próximo fora de Euforia entrar no estado. Euforia: regenera 2 de energia/s e concede um bônus de velocidade de ataque que não acumula, conforme a quantidade de Animas de Alegria na preparação.',
    tiers: [
      { count: 2, name: 'Festa', desc: '5s de Euforia; +20% de velocidade de ataque.' },
      { count: 4, name: 'Confete', desc: '6s de Euforia; +40% de velocidade de ataque.' },
      { count: 6, name: 'Carnaval', desc: '7s de Euforia; +60% de velocidade de ataque.' },
    ],
  },
  peace: {
    id: 'peace',
    name: 'Paz',
    en: 'Peace',
    color: '#99f6e4',
    color2: '#0f766e',
    icon: 'Bird',
    lore: 'A paz não é ausência de guerra; é o que sobra depois dela.',
    effect:
      'Todos os Animas aliados ganham Armadura e Resistência Mágica. Outras habilidades ainda não foram desbloqueadas.',
    tiers: [
      { count: 2, name: 'Trégua', desc: '+10% de Armadura e Resistência Mágica para todos os aliados.' },
      { count: 4, name: 'Santuário', desc: '+20% de Armadura e Resistência Mágica para todos os aliados.' },
    ],
  },
  prosperity: {
    id: 'prosperity',
    name: 'Prosperidade',
    en: 'Prosperity',
    color: '#34d399',
    color2: '#047857',
    icon: 'Coins',
    lore: 'A abundância é generosa com quem sabe dividi-la.',
    effect:
      'Todos os Animas aliados ganham Chance de Crítico. Outras habilidades ainda não foram desbloqueadas.',
    tiers: [
      { count: 1, name: 'Sorte Grande', desc: '+10% de Chance de Crítico para todos os aliados.' },
      { count: 3, name: 'Fortuna', desc: '+20% de Chance de Crítico para todos os aliados.' },
    ],
  },
};

export const ASPECT_LIST = Object.values(ASPECTS);
