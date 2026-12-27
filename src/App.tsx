import { useEffect, useState } from "react";

import SplashScreen from "./components/layout/SplashScreen";
import MainLayout from "./layouts/MainLayout";

export default function App() {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setStage(1), 1200);
    const t2 = setTimeout(() => setStage(2), 4200);
    const t3 = setTimeout(() => setStage(3), 7200);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  if (stage < 3) {
    return <SplashScreen />;
  }

  return <MainLayout />;
}