"use client";
import Image, { type ImageProps } from "next/image";
import { useState } from "react";
export function StudioImage(props: ImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  return <>
    {!loaded && !failed && <span aria-hidden="true" className="image-placeholder absolute inset-0" />}
    {failed ? <span className="absolute inset-0 flex items-center justify-center p-4 text-center text-xs text-muted">{props.alt}</span> : <Image {...props} alt={props.alt} onLoad={() => setLoaded(true)} onError={() => setFailed(true)} className={`${props.className ?? ""} studio-image ${loaded ? "is-loaded" : ""}`} />}
  </>;
}
