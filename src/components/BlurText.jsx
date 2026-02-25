import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionTemplate,
} from "framer-motion";

export default function BlurText() {
  const sectionRef = useRef(null);

  const text = `Every photograph should make an impact. 
  I capture moments that blend artistry, storytelling, 
  and emotion to create visuals that stand out.`;

  const words = text.split(" ");

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const getWordStyle = (index) => {
    const total = words.length;
    const start = index / total;
    const end = (index + 1) / total;

    const blur = useTransform(scrollYProgress, [start, end], [12, 0]);
    const opacity = useTransform(scrollYProgress, [start, end], [0.2, 1]);
    const filter = useMotionTemplate`blur(${blur}px)`;

    return { filter, opacity };
  };

  return (
    <section
      ref={sectionRef}
      style={{
        minHeight: "180vh",
        paddingBottom: "100px",
      }}
    >
      {/* Sticky Text */}
      <motion.p
        style={{
          fontSize: "42px",
          lineHeight: "1.3",
          maxWidth: "60%",
          margin: "0 auto",
          textAlign: "center",
          fontWeight: 400,
          position: "sticky",
          top: "20vh",
          zIndex: 1,
        }}
      >
        {words.map((word, index) => {
          const style = getWordStyle(index);

          return (
            <motion.span
              key={index}
              style={{
                marginRight: "8px",
                display: "inline-block",
                ...style,
              }}
            >
              {word}
            </motion.span>
          );
        })}
      </motion.p>

      {/* Images Section */}
      <div
        className="flexImg"
        style={{
          marginTop: "60vh",
          padding: "0 8%",
        }}
      >
        <div className="first-row" style={{ display: "flex",  gap: "250px", marginBottom: "40px" }}>
          <img src="/images/b.png" style={{ height: 280, zIndex: 3, width: 280, borderRadius: 12 }} />
          <img src="/images/c.png" style={{ height: 280, zIndex: 3, width: 280, borderRadius: 12 }} />
        </div>

        <div className="second-row" style={{zIndex: 3, marginBottom: "40px", }}>
          <img
            src="/images/gol.png"
            style={{ height: 320,  borderRadius: 12 }}
          />
        </div>

        <div className="third-row" style={{ display: "flex", gap: "250px", marginBottom: "40px" }}>
          <img src="/images/kh.png" style={{ height: 280, zIndex: 3, borderRadius: 12,  width: 280}} />
          <img src="/images/kol.png" style={{ height: 280, zIndex: 3, borderRadius: 12, width: 280}} />
        </div>

        <div style={{zIndex: 3,}}>
          <img
            src="/images/i.png"
            style={{
              width: "100%",
              borderRadius: 12,
             
            }}
          />
        </div>
      </div>
    </section>
  );
}
