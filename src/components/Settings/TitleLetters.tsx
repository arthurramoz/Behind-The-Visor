import gsap from 'gsap';
import type { PointerEvent } from 'react';
import { useTheme } from 'styled-components';
import { prefersCalm } from '@/utils/prefersCalm';
import { Heading, Letter } from './styles';

interface TitleLettersProps {
  id: string;
  text: string;
  color: string;
}

const TitleLetters = ({ id, text, color }: TitleLettersProps) => {
  const { colors } = useTheme();
  const letters = Array.from(text, (letter, position) => ({
    letter,
    key: `${letter}-${position}`,
  }));

  const jump = ({ currentTarget }: PointerEvent<HTMLElement>) => {
    if (prefersCalm()) return;
    gsap.killTweensOf(currentTarget);
    gsap
      .timeline()
      .to(currentTarget, {
        yPercent: -38,
        rotation: gsap.utils.random(-28, 28),
        scale: 1.3,
        color,
        duration: 0.16,
        ease: 'power2.out',
      })
      .to(currentTarget, {
        yPercent: 0,
        rotation: 0,
        scale: 1,
        color: colors.white,
        duration: 1.1,
        ease: 'elastic.out(1.2, 0.35)',
      });
  };

  return (
    <Heading id={id} aria-label={text}>
      {letters.map(({ letter, key }) => (
        <Letter key={key} data-letter aria-hidden="true">
          <span onPointerEnter={jump}>{letter}</span>
        </Letter>
      ))}
    </Heading>
  );
};

export default TitleLetters;
