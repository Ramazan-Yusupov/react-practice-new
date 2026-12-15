import 'img-auto-parallax/define';

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'img-auto-parallax': HTMLAttributes<HTMLElement> & {
        src: string;
        alt?: string;
        strength?: string;
        'src-depth'?: string;
        'focus-blur'?: string;
        'focus-blur-on'?: string;
        smoothing?: string;
        idle?: string;
      };
    }
  }
}

interface ParallaxImageProps {
  src: string;
  alt: string;
  focusBlur?: string;
  focusBlurOn?: string;
  idle?: string;
  smoothing?: string;
  strength?: string;
  className?: string;
}

export function ParallaxImage({
  src,
  alt,
  focusBlur,
  focusBlurOn,
  idle,
  smoothing,
  strength,
  className,
}: ParallaxImageProps) {
  return (
    <div className={className}>
      <img-auto-parallax
        src={src}
        alt={alt}
        focus-blur={focusBlur}
        focus-blur-on={focusBlurOn}
        idle={idle}
        smoothing={smoothing}
        strength={strength}
        style={{ borderRadius: '10px' }}
      />
    </div>
  );
}
