export const gameTypeLabels = {
  acao: "Ação",
  aventura: "Aventura",
  estrategia: "Estratégia",
  plataforma: "Plataforma",
  "quebra-cabeca": "Quebra-cabeça",
  rpg: "RPG",
  simulacao: "Simulação",
};

export type GameType = keyof typeof gameTypeLabels;

export function isGameType(value: string): value is GameType {
  return Object.hasOwn(gameTypeLabels, value);
}
