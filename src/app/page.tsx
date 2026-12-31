import Logo from '@/components/Logo/Logo';
import RevealHero from '@/components/RevealHero/RevealHero';

const IndexPage = () => (
  <main>
    <Logo />
    <RevealHero
      title={['Behind', 'the', 'Visor']}
      baseSrc="/images/rosto"
      revealSrc="/images/capacete"
      alt="Piloto de uniforme, de frente. Ao passar o mouse ou o dedo, aparece o capacete."
    />
  </main>
);

export default IndexPage;
