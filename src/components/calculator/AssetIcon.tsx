interface AssetIconProps {
  src: string;
  size?: number;
}

export function AssetIcon({ src, size = 18 }: AssetIconProps) {
  return (
    <img
      src={src}
      alt=""
      loading="lazy"
      width={size}
      height={size}
      className="inline-block shrink-0 object-contain"
      style={{ width: size, height: size }}
    />
  );
}
