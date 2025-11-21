import { useEffect } from "react";

const FallingTangerines = () => {
  useEffect(() => {
    const createTangerine = () => {
      const t = document.createElement("div");
      t.className = "tangerine";

      t.style.left = Math.random() * window.innerWidth + "px";
      t.style.fontSize = 20 + Math.random() * 30 + "px";
      t.style.opacity = Math.random().toString();

      t.innerHTML = "🍊";

      document.body.appendChild(t);

      setTimeout(() => t.remove(), 6000);
    };

    const interval = setInterval(createTangerine, 200);

    return () => clearInterval(interval);
  }, []);

  return null;
};

export default FallingTangerines;
