'use client'

import { useCallback, useState } from 'react'
import ProjectPlaceholder from './ProjectPlaceholder.jsx'

/** A 16:10 project screenshot, or the drawn placeholder when there is none. */
export default function ProjectImage({ src, alt, name, index = 0 }) {
  const [failed, setFailed] = useState(false)
  // On the prerendered page an image can fail before React is listening for errors.
  const checkImage = useCallback((image) => {
    if (image?.complete && image.naturalWidth === 0) setFailed(true)
  }, [])

  return (
    <div className="aspect-[16/10] overflow-hidden rounded-xl border border-line bg-base-800 transition duration-500 ease-out-soft group-hover:-translate-y-1 group-hover:border-blue sm:rounded-2xl">
      <div className="settle size-full">
        {src && !failed ? (
          <img
            ref={checkImage}
            src={src}
            alt={alt}
            width="1280"
            height="800"
            loading="lazy"
            decoding="async"
            onError={() => setFailed(true)}
            className="size-full object-cover object-top transition-transform duration-700 ease-out-soft group-hover:scale-[1.03]"
          />
        ) : (
          <ProjectPlaceholder name={name} index={index} />
        )}
      </div>
    </div>
  )
}
