import type { Settings } from '@/types/settings';
import { Comet } from './dockStyles';

const tailLength = { short: 24, medium: 40, long: 62 };
const HEAD_X = 70;

const TrailShape = ({ trail }: { trail: Settings['trail'] }) => {
  const tip = HEAD_X - tailLength[trail];
  const width = HEAD_X + 14 - tip;
  return (
    <Comet
      viewBox={`${tip} 0 ${width} 28`}
      $width={width / 16}
      aria-hidden="true"
    >
      <path
        d={`M${tip} 14Q${HEAD_X - 12} 10 ${HEAD_X} 1V27Q${
          HEAD_X - 12
        } 18 ${tip} 14Z`}
      />
      <circle cx={HEAD_X} cy="14" r="13" />
    </Comet>
  );
};

export default TrailShape;
