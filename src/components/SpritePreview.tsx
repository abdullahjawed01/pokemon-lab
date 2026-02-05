"use client";

import { useState } from "react";

interface Props {
  src: string;
  name: string;
}

export default function SpritePreview({
  src,
  name,
}: Props) {
  const [show, setShow] = useState(false);

  return (
    <div
      className="relative"
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
    >
      <img
        src={src}
        alt={name}
        className="w-10 h-10 cursor-pointer hover:scale-110 transition drop-shadow-[0_0_6px_cyan]"

      />

      {show && (
        <div className="absolute z-40 top-12 left-0 bg-white p-2 shadow-lg rounded">
          <img
            src={src}
            alt={name}
            className="w-50 h-32 drop-shadow-[0_0_20px_cyan]"

          />
        </div>
      )}
    </div>
  );
}
