import { useState } from 'react';
import { ImageOff } from 'lucide-react';

// Renders an image and swaps in a neutral placeholder if the URL fails,
// so a dead photo link never leaves a broken-image icon on the page.
export default function SafeImage({ src, alt, className = '' }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-sand text-muted ${className}`}
      >
        <ImageOff size={28} strokeWidth={1.5} />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`bg-sand object-cover ${className}`}
    />
  );
}
