import React from 'react';

declare global {
  namespace JSX {
    interface IntrinsicElements {
      'body-text': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        text?: string;
        class?: string;
      };
    }
  }
}

declare module 'react-typed' {
  import React from 'react';
  interface ReactTypedProps {
    strings: string[];
    typeSpeed?: number;
    backSpeed?: number;
    loop?: boolean;
    backDelay?: number;
    showCursor?: boolean;
    cursorChar?: string;
    [key: string]: unknown;
  }
  const ReactTyped: React.FC<ReactTypedProps>;
  export default ReactTyped;
}

declare module 'react-inner-image-zoom' {
  import React from 'react';
  interface InnerImageZoomProps {
    src: string;
    zoomSrc?: string;
    width?: number;
    height?: number;
    hideCloseButton?: boolean;
    hideHint?: boolean;
    className?: string;
    alt?: string;
    [key: string]: unknown;
  }
  const InnerImageZoom: React.FC<InnerImageZoomProps>;
  export default InnerImageZoom;
}

declare module '*.css' {
  const styles: Record<string, string>;
  export default styles;
}

export {};
