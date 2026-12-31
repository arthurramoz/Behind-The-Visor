'use client';

import {
  KeyboardEvent,
  PropsWithChildren,
  useEffect,
  useRef,
  useState,
} from 'react';
import { useTheme } from 'styled-components';
import Logo from '@/components/Logo/Logo';
import { useSettings } from '@/hooks/useSettings';
import type { SettingName } from '@/types/settings';
import { settingsOptions } from '@/utils/settingsOptions';
import CornerAction from './CornerAction';
import EffectPreview from './EffectPreview';
import { CloseIcon, GearIcon } from './icons';
import OptionGroup from './OptionGroup';
import {
  Content,
  Curtain,
  Form,
  Note,
  PageClip,
  Panel,
  ScrollArea,
} from './styles';
import TitleLetters from './TitleLetters';
import { usePanelMotion } from './usePanelMotion';

const names = Object.keys(settingsOptions) as SettingName[];

const SettingsScreen = ({ children }: PropsWithChildren) => {
  const { settings } = useSettings();
  const [open, setOpen] = useState(false);
  const [wasOpened, setWasOpened] = useState(false);
  const openButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const { pageRef, curtainsRef, scrollRef } = usePanelMotion(open);
  const { palettes } = useTheme();
  const { signal, sky } = palettes[settings.palette];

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
          <CornerAction
            ref={openButton}
            aria-label="Abrir configurações"
            aria-haspopup="dialog"
            onClick={show}
          >
            <GearIcon />
          </CornerAction>
        </div>
      </PageClip>

      <div ref={curtainsRef}>
        <Curtain $color={signal} />
        <Curtain $color={sky} />
        <Panel
          role="dialog"
          aria-modal="true"
          aria-labelledby="settings-title"
          onKeyDown={closeOnEscape}
        >
          <Logo light />
          <CornerAction
            ref={closeButton}
            aria-label="Fechar configurações"
            onClick={() => setOpen(false)}
            light
          >
            <CloseIcon />
          </CornerAction>
          <ScrollArea ref={scrollRef}>
            <Content>
              {wasOpened && <EffectPreview {...settings} />}
              <Form>
                <TitleLetters
                  id="settings-title"
                  text="Configurações"
                  color={signal}
                />
                {names.map(name => (
                  <OptionGroup key={name} name={name} />
                ))}
                <Note data-pop>
                  Suas escolhas ficam salvas neste navegador.
                </Note>
              </Form>
            </Content>
          </ScrollArea>
        </Panel>
      </div>
    </>
  );
};

export default SettingsScreen;
