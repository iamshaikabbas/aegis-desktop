import { motion } from "framer-motion";

export default function RotatingGlobe() {
  return (
    <div className="relative flex items-center justify-center">
      <div className="absolute h-52 w-52 rounded-full bg-violet-600/20 blur-3xl" />

      <motion.div
        animate={{ rotate: 360 }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
        className="relative h-44 w-44 rounded-full border-2 border-violet-500 shadow-[0_0_40px_#8B5CF6]"
      >
        <div className="absolute left-1/2 top-1/2 h-[2px] w-full -translate-x-1/2 -translate-y-1/2 bg-violet-400/60" />

        <div className="absolute left-1/2 top-1/2 h-[60%] w-full -translate-x-1/2 -translate-y-1/2 rounded-full border border-violet-400/40" />

        <div className="absolute left-1/2 top-1/2 h-[30%] w-full -translate-x-1/2 -translate-y-1/2 rounded-full border border-violet-400/30" />

        <div className="absolute left-1/2 top-0 h-full w-[2px] -translate-x-1/2 bg-violet-400/60" />

        <div className="absolute left-1/2 top-0 h-full w-[60%] -translate-x-1/2 rounded-full border border-violet-400/40" />

        <div className="absolute left-1/2 top-0 h-full w-[30%] -translate-x-1/2 rounded-full border border-violet-400/30" />
      </motion.div>
    </div>
  );
}