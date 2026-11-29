import React, { useState } from "react";

// Remote images get a size hint; if one fails (or the project is under NDA) a quiet tile shows instead.
export default function ProjectImage({ src, alt, size = 1024, className = "" }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) {
    return <div className={`img-ph ${className}`} aria-hidden="true"><span>{alt}</span></div>;
  }
  const url = src.startsWith("http") ? `${src}?scale-down-to=${size}` : src;
  return <img className={className} src={url} alt={alt} loading="lazy" onError={() => setFailed(true)} />;
}
