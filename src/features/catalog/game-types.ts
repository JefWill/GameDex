export const gameTypeLabels = {
  acao: "Ação",
  aventura: "Aventura",
  estrategia: "Estratégia",
  plataforma: "Plataforma",
  "quebra-cabeca": "Quebra-cabeça",
  rpg: "RPG",
  simulacao: "Simulação",
};

export function isGameType(value: string) {
  return Object.hasOwn(gameTypeLabels, value);
}
