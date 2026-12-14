import type { DetailedHTMLProps, HTMLAttributes } from 'react';

interface HyperframesPlayerAttributes extends HTMLAttributes<HTMLElement> {
  src?: string;
  srcdoc?: string;
  type?: string;
  width?: number | string;
  height?: number | string;
  controls?: boolean;
  autoplay?: boolean;
  loop?: boolean;
  muted?: boolean;
  poster?: string;
  'playback-rate'?: number | string;
  'assets-loading-ui'?: 'player' | 'none';
  'disable-fullscreen'?: boolean;
  'disable-click-to-play'?: boolean;
  'low-power-idle'?: boolean;
  'no-load-timeout'?: boolean;
}

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'hyperframes-player': DetailedHTMLProps<HyperframesPlayerAttributes, HTMLElement>;
    }
  }
}
