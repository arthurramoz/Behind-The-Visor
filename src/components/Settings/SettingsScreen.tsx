'use client';

import {
  KeyboardEvent,
  PropsWithChildren,
  useEffect,
  useRef,
  useState,
} from 'react';
import { useTheme } from 'styled-components';
import { useSettings } from '@/hooks/useSettings';
import { settingsOptions } from '@/utils/settingsOptions';
import CornerAction from './CornerAction';
import Dock from './Dock';
import { CloseIcon, GearIcon } from './icons';
import Scene from './Scene';
import { Scenes, Stage } from './sceneStyles';
import { Curtain, HiddenTitle, PageClip, Panel, ScrollArea } from './styles';
import { usePanelMotion } from './usePanelMotion';

const { palette } = settingsOptions;

const SettingsScreen = ({ children }: PropsWithChildren) => {
  const { settings } = useSettings();
  const [open, setOpen] = useState(false);
  const [wasOpened, setWasOpened] = useState(false);
  const openButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const { pageRef, curtainsRef, scrollRef } = usePanelMotion(open);
  const { palettes } = useTheme();
  const { signal, sky } = palettes[settings.palette];

  useEffect(() => {
    if (!wasOpened) return;
    pageRef.current?.toggleAttribute('inert', open);
    panelRef.current?.toggleAttribute('inert', !open);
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
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="settings-title"
          onKeyDown={closeOnEscape}
        >
          <CornerAction
            ref={closeButton}
            aria-label="Fechar configurações"
            onClick={() => setOpen(false)}
          >
            <CloseIcon />
          </CornerAction>
          <ScrollArea ref={scrollRef}>
            <HiddenTitle id="settings-title">Configurações</HiddenTitle>
            <Stage>
              <Scenes role="radiogroup" aria-label={palette.label}>
                {wasOpened &&
                  palette.choices.map(({ value, label }, i) => (
                    <Scene
                      key={value}
                      palette={value}
                      label={label}
                      startSeconds={0.5 + i * 1.3}
                    />
                  ))}
              </Scenes>
              <Dock />
            </Stage>
          </ScrollArea>
        </Panel>
      </div>
    </>
  );
};

export default SettingsScreen;
