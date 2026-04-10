import Image from "next/image";

type Props = {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

export function PortfolioImage({ src, alt, className, sizes, priority }: Props) {
  const s = sizes ?? "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw";
  return (
    <Image
      src={src}
      alt={alt}
      fill
      className={className}
      sizes={s}
      priority={priority}
    />
  );
}
