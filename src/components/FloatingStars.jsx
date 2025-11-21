import React, { useEffect } from "react";

export default function FloatingStars() {
  useEffect(() => {
    const createStar = () => {
      const star = document.createElement("div");
      star.className = "star";

      // random horizontal position
      star.style.left = Math.random() * window.innerWidth + "px";

      // random size
      star.style.width = star.style.height = Math.random() * 3 + 2 + "px";

      // random animation duration
      star.style.animationDuration = 6 + Math.random() * 4 + "s";

      // random opacity
      star.style.opacity = Math.random() * 0.8 + 0.2;

      document.body.appendChild(star);

      setTimeout(() => star.remove(), 10000);
    };

    const interval = setInterval(createStar, 300);

    return () => clearInterval(interval);
  }, []);

  return null;
}
