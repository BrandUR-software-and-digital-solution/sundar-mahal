import Image, { type ImageProps } from "next/image";
import { publicAssetPath } from "@/lib/site";

export default function SiteImage({ src, ...props }: ImageProps) {
  return (
    <Image
      {...props}
      src={typeof src === "string" ? publicAssetPath(src) : src}
    />
  );
}
