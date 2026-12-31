/** Copia o nome da tela para um canvas, na mesma posição, para ele mudar de cor na mancha. */
export const drawWords = (
  title: HTMLElement,
  screen: DOMRect,
  scale: number,
) => {
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(screen.width * scale);
  canvas.height = Math.round(screen.height * scale);
  const context = canvas.getContext('2d');
  if (!context) return canvas;

  context.scale(scale, scale);

  title.querySelectorAll('span').forEach(word => {
    const box = word.getBoundingClientRect();
    const { fontFamily, fontSize, fontWeight } = getComputedStyle(word);
    context.font = `${fontWeight} ${fontSize} ${fontFamily}`;
    const text = word.textContent ?? '';
    const { fontBoundingBoxAscent: ascent, fontBoundingBoxDescent: descent } =
      context.measureText(text);
    context.fillText(
      text,
      box.left - screen.left,
      box.top - screen.top + (box.height - ascent - descent) / 2 + ascent,
    );
  });

  return canvas;
};
