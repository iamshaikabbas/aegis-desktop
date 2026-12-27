import { motion } from "framer-motion";
import RotatingGlobe from "./RotatingGlobe";

export default function SplashScreen() {
  return (
    <div className="flex h-screen w-screen flex-col items-center justify-center bg-[#0B0B12]">

      <RotatingGlobe />

      <motion.h1
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="mt-12 text-6xl font-bold tracking-[0.4rem] text-violet-400"
      >
        AEGIS
      </motion.h1>

      <p className="mt-4 text-lg text-gray-400">
        Adaptive Educational & General Intelligence System
      </p>

      <div className="mt-12 h-2 w-72 overflow-hidden rounded-full bg-zinc-800">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ duration: 2 }}
          className="h-full rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500"
        />
      </div>

      <p className="mt-5 text-sm text-zinc-500">
        Initializing AEGIS Engine...
      </p>

    </div>
  );
}