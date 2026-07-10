import { useEffect, useState } from "react";

type LikeBurstButtonProps = {
  ariaLabel: string;
};

export function LikeBurstButton({ ariaLabel }: LikeBurstButtonProps) {
  const [liked, setLiked] = useState(false);
  const [burst, setBurst] = useState(false);

  useEffect(() => {
    if (!burst) return;
    const timeout = window.setTimeout(() => setBurst(false), 620);
    return () => window.clearTimeout(timeout);
  }, [burst]);

  return (
    <button
      type="button"
      aria-label={ariaLabel}
      aria-pressed={liked}
      onClick={() => {
        setLiked((value) => !value);
        setBurst(true);
      }}
      className={`icon-btn kinetic-squish like-burst-btn ${liked ? "like-burst-active" : ""}`}
    >
      <span className="relative z-10">Like</span>
      <span aria-hidden="true" className="like-heart">
        ❤
      </span>
      {Array.from({ length: 6 }).map((_, index) => (
        <span
          key={index}
          aria-hidden="true"
          className={`like-particle ${burst ? "like-particle-active" : ""}`}
        />
      ))}
    </button>
  );
}
