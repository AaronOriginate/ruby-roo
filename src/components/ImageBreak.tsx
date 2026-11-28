import Image from 'next/image';

export function ImageBreak({ src, alt, height = 'h-[45vh]' }: { src: string; alt: string; height?: string }) {
  return (
    <div className={`relative w-full ${height} overflow-hidden`}>
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-bg-primary/30" aria-hidden="true" />
    </div>
  );
}
