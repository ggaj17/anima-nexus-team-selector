export const EMPTY_HEROES = [null, null, null];
export const EMPTY_BOARD = Array(8).fill(null);

export const DEMO_STATE = {
  heroIds: ['bai-mei', 'breadhead', 'carole'],
  boardIds: [
    'inkifoal',
    'hugglebeary',
    'hoppelon',
    'mimoo',
    'seroplumanth',
    'umpurrella',
    'beaubeanie',
    'plumelune',
  ],
};

export const PRESET_COMP = {
  id: 'espelhos-de-iia',
  name: 'Espelhos de Iia',
  tagline: 'Realidade + Beleza',
  description:
    'Uma composição de controle e sustentação: Bai Mei congela a frente, Breadhead abre espaço e Carole transforma escudo em presença de arena.',
  ...DEMO_STATE,
};
