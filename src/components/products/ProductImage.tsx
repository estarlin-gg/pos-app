import { useState } from "react";
import { IoFastFoodOutline } from "react-icons/io5";

interface ProductImageProps {
  src: string;
  alt: string;
  className?: string;
}

export const ProductImage = ({ src, alt, className }: ProductImageProps) => {
  const [error, setError] = useState(false);
  const showPlaceholder = !src || error;

  if (showPlaceholder) {
    return (
      <div
        className={`${className} bg-base-200 flex items-center justify-center`}
      >
        <IoFastFoodOutline size={40} className="opacity-50 text-base-content/50" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setError(true)}
    />
  );
};
