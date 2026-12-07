import { asset } from "@/lib/base";

type Props = {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
};

export function CoverImage({ src, alt, className = "", priority = false }: Props) {
  return (
    <img
      src={asset(src)}
      alt={alt}
      className={className}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      width={1200}
      height={675}
    />
  );
}
