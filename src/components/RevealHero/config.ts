/** Ajuste o efeito aqui. As medidas são proporcionais à altura da foto (1 = altura inteira). */
export const revealConfig = {
  /** Tamanho da mancha, conforme a escolha nas configurações. */
  radius: { small: 0.14, medium: 0.2, large: 0.28 },
  /** Quantos pontos formam o rastro. */
  trailPoints: 12,
  /** Velocidade do rastro: menor = rastro mais longo e lento. */
  trailSpeed: { short: 40, medium: 20, long: 9 },
  /** Tamanho do último ponto do rastro em relação ao primeiro. */
  tailScale: 0.3,
  /** Quanto a borda ondula. */
  wobble: 0.09,
  /** Atraso da mancha em relação ao mouse, em segundos. */
  followDuration: 0.35,
};
