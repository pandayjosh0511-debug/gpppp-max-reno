import { useEffect, useState } from 'react';

type SmartImageProps = {
  src: string;
  whiteBackground?: boolean;
  alt: string;
  className?: string;
  imgClassName?: string;
  loading?: 'lazy' | 'eager';
  fetchPriority?: 'high' | 'low' | 'auto';
};


export function SmartImage({ src, alt, className = '', imgClassName = '', loading = 'lazy', fetchPriority, whiteBackground = false }: SmartImageProps) {
  const [loaded, setLoaded] = useState(false);
  
  const [errored, setErrored] = useState(false);

  useEffect(() => {
    setLoaded(false);
    setErrored(false);
  }, [src]);

  return (
    <div className={`relative overflow-hidden ${whiteBackground ? 'bg-white' : 'bg-gradient-to-br from-sage via-ink to-obsidian'} ${className}`}>
      {!loaded && !errored && (
        <div className={`absolute inset-0 animate-pulse ${whiteBackground ? "bg-neutral-100" : "bg-gradient-to-br from-sage/40 via-ink/60 to-obsidian/80"}`} />
      )}
      {errored ? (
        <div className={`absolute inset-0 flex items-center justify-center ${whiteBackground ? "bg-white text-ink/50" : "bg-gradient-to-br from-sage via-ink to-obsidian text-champagne/60"}`}>
          <span className="text-[0.6rem] uppercase tracking-ultra-wide">Image unavailable</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={loading}
          fetchPriority={fetchPriority}
          onLoad={() => setLoaded(true)}
          onError={() => { setLoaded(false); setErrored(true); }}
          className={`h-full w-full object-cover transition-opacity duration-700 ${loaded ? 'opacity-100' : 'opacity-0'} ${imgClassName}`}
        />
      )}
    </div>
  );
}
