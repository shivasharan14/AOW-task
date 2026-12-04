"use client";

import { useRef, useState } from "react";
import { Play } from "lucide-react";

// The thumbnail is the real first frame of the video (#t=0.5), not a placeholder image.
export default function VideoPlayer({ src }: { src: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  const start = () => {
    setStarted(true);
    ref.current?.play();
  };

  return (
    <div className="relative overflow-hidden rounded-lg bg-black">
      <video
        ref={ref}
        className="h-auto w-full"
        controls={started}
        preload="metadata"
        playsInline
        onPlay={() => setStarted(true)}
        onEnded={() => setStarted(false)}
      >
        <source src={`${src}#t=0.5`} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      {!started && (
        <button
          onClick={start}
          aria-label="Play video"
          className="absolute inset-0 flex items-center justify-center bg-black/10 transition hover:bg-black/20"
        >
          <span className="flex h-20 w-20 items-center justify-center rounded-full bg-[#00418d] shadow-lg">
            <Play className="ml-1 h-10 w-10 text-white" />
          </span>
        </button>
      )}
    </div>
  );
}