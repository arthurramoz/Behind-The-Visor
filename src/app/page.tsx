import Logo from '@/components/Logo/Logo';
import RevealHero from '@/components/RevealHero/RevealHero';
import SettingsScreen from '@/components/Settings/SettingsScreen';

const IndexPage = () => (
  <SettingsScreen>
    <main>
      <Logo />
      <RevealHero
        title={['Behind', 'the', 'Visor']}
        baseSrc="/images/rosto"
        revealSrc="/images/capacete"
        alt="Piloto de macacão de corrida, de frente. Ao passar o mouse ou o dedo, aparece o capacete."
      />
    </main>
  </SettingsScreen>
);

export default IndexPage;
