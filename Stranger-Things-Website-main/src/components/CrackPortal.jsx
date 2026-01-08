import { useEffect, useRef } from "react";
import "./CrackPortal.css";

export default function CrackPortal() {
  const stageRef = useRef(null);

  useEffect(() => {
    const stage = stageRef.current;

    const onScroll = () => {
      const rect = stage.getBoundingClientRect();
      const vh = window.innerHeight;

      let progress = (vh - rect.top) / (vh * 1.6);
      progress = Math.max(0, Math.min(progress, 1));

      stage.style.setProperty("--p", progress);
    };

    window.addEventListener("scroll", onScroll);
    onScroll();

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section ref={stageRef} className="crack-stage">
      <div className="crack-fixed">
        <img
          src="/images/crack.png"
          alt="portal crack"
          className="crack-core"
        />
      </div>
    </section>
  );
}
