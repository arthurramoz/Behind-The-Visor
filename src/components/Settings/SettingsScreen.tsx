'use client';

import {
  KeyboardEvent,
  PropsWithChildren,
  useEffect,
  useRef,
  useState,
} from 'react';
import Logo from '@/components/Logo/Logo';
import { useSettings } from '@/hooks/useSettings';
import type { SettingName } from '@/types/settings';
import { settingsOptions } from '@/utils/settingsOptions';
import EffectPreview from './EffectPreview';
import { CloseIcon, GearIcon } from './icons';
import OptionGroup from './OptionGroup';
import {
  Content,
  CornerButton,
  Form,
  Note,
  PageClip,
  Panel,
  ScrollArea,
} from './styles';
import { usePanelMotion } from './usePanelMotion';

const names = Object.keys(settingsOptions) as SettingName[];

/** Envolve a página: a engrenagem fica no canto e a tela de configurações desce por cima. */
const SettingsScreen = ({ children }: PropsWithChildren) => {
  const { settings } = useSettings();
  const [open, setOpen] = useState(false);
  const [wasOpened, setWasOpened] = useState(false);
  const openButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const { pageRef, panelRef, scrollRef } = usePanelMotion(
    open,
    settings.motion === 'reduced',
  );

  // Com a tela aberta, o teclado e o leitor de tela não alcançam a página de trás.
  useEffect(() => {
    if (!wasOpened) return;
    pageRef.current?.toggleAttribute('inert', open);
    (open ? closeButton : openButton).current?.focus({ preventScroll: true });
  }, [open, wasOpened, pageRef]);

  const show = () => {
    setWasOpened(true);
    setOpen(true);
  };
  const closeOnEscape = (event: KeyboardEvent) => {
    if (event.key === 'Escape') setOpen(false);
  };

  return (
    <>
      <PageClip>
        <div ref={pageRef}>
          {children}
          <CornerButton
            ref={openButton}
            type="button"
            aria-label="Abrir configurações"
            aria-haspopup="dialog"
            onClick={show}
          >
            <GearIcon />
          </CornerButton>
        </div>
      </PageClip>

      <Panel
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="settings-title"
        onKeyDown={closeOnEscape}
      >
        <Logo light />
        <CornerButton
          ref={closeButton}
          type="button"
          aria-label="Fechar configurações"
          onClick={() => setOpen(false)}
          $light
        >
          <CloseIcon />
        </CornerButton>
        <ScrollArea ref={scrollRef}>
          <Content>
            {wasOpened && <EffectPreview {...settings} />}
            <Form>
              <h2 id="settings-title" data-rise>
                Configurações
              </h2>
              {names.map(name => (
                <OptionGroup key={name} name={name} />
              ))}
              <Note data-rise>Suas escolhas ficam salvas neste navegador.</Note>
            </Form>
          </Content>
        </ScrollArea>
      </Panel>
    </>
  );
};

export default SettingsScreen;
