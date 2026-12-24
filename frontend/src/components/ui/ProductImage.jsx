import { useEffect, useState } from "react";
import { MdOutlineImageNotSupported } from "react-icons/md";

/** Product photo that shows a neutral placeholder when the URL is missing or broken */
const ProductImage = ({ src, alt, className = "" }) => {
  const [failed, setFailed] = useState(false);

  useEffect(() => setFailed(false), [src]);

  if (!src || failed) {
    return (
      <span
        role="img"
        aria-label={alt}
        className="flex h-full w-full items-center justify-center bg-gray-100 text-4xl text-gray-400"
      >
        <MdOutlineImageNotSupported />
      </span>
    );
  }

  return (
    <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} className={className} />
  );
};

export default ProductImage;
