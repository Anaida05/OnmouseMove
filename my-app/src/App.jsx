import { motion, useMotionValue, useSpring } from "framer-motion";
import "./App.css"; 

const ITEMS = [
  { icon: "⚡", label: "GitHub Actions" },
  { icon: "🐳", label: "Docker" },
  { icon: "🎨", label: "Figma" },
  { icon: "☁️", label: "AWS" },
  { icon: "▲", label: "Vercel" },
  { icon: "🦕", label: "TypeScript" },
  { icon: "⚛️", label: "React" },
  { icon: "🐍", label: "Python" },
];

const doubled = [...ITEMS, ...ITEMS];

const Marquee = () => (
  <div className="marquee-wrapper">
    <div className="marquee-track">
      {doubled.map((item, i) => (
        <div className="marquee-item" key={i}>
          <span>{item.icon}</span>
          <span>{item.label}</span>
        </div>
      ))}
    </div>
  </div>
);

const App = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 100, damping: 15 });
  const smoothY = useSpring(mouseY, { stiffness: 100, damping: 15 });

  window.onmousemove = (e) => {
    mouseX.set(e.clientX / 20);
    mouseY.set(e.clientY / 20);
  };

  return (
    <>
      <Marquee />
      <motion.div style={{ x: smoothX, y: smoothY }}>🦆</motion.div>
    </>
  );
};


export default App;