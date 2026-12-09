import React from 'react';

interface ProductPhotoProps {
  src: string;
  alt: string;
  filter?: string;
  className?: string;
}

export const ProductPhoto: React.FC<ProductPhotoProps> = ({
  src,
  alt,
  filter = 'none',
  className = 'h-full w-full object-contain',
}) => {
  const [failed, setFailed] = React.useState(false);

  React.useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed) {
    return (
      <div className="flex h-full w-full items-center justify-center rounded-xl bg-[#ECEEF2] p-3 text-center">
        <span className="font-display text-xs font-bold text-zinc-700">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      style={{ filter }}
      className={className}
      loading="eager"
      draggable={false}
    />
  );
};
