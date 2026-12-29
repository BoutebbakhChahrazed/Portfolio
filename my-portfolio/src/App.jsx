import { MotionConfig } from "framer-motion";
import { Header } from "./Pages/Header";

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="paper-grain" aria-hidden="true" />
      <Header />
    </MotionConfig>
  );
}

export default App;
