import { motion } from "framer-motion";
import profileCircle from "@/assets/profile-circle.webp";

// Colourful "disco" ring that keeps circling the photo's border.
const DISCO_RING =
  "conic-gradient(from 0deg, #00e5ff, #3b82f6, #a855f7, #ff2d95, #ff9a3c, #ffe14d, #4ade80, #00e5ff)";
// One full turn every 6 seconds (change "6s" to make it faster or slower).
const SPIN_SPEED = { animationDuration: "6s" };

export function ProfilePhoto() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.3, duration: 0.8 }}
      className="relative mx-auto w-full max-w-sm"
    >
      {/* soft round glow behind the photo */}
      <div className="absolute -inset-6 rounded-full bg-[var(--gradient-primary)] opacity-30 blur-2xl" />

      <div className="relative aspect-square w-full">
        {/* neon glow of the ring */}
        <div
          aria-hidden="true"
          className="absolute -inset-1 animate-spin rounded-full opacity-60 blur-md motion-reduce:animate-none"
          style={{ background: DISCO_RING, ...SPIN_SPEED }}
        />
        {/* the circling ring itself */}
        <div
          aria-hidden="true"
          className="absolute inset-0 animate-spin rounded-full motion-reduce:animate-none"
          style={{ background: DISCO_RING, ...SPIN_SPEED }}
        />
        {/* circular photo */}
        <div className="absolute inset-[5px] overflow-hidden rounded-full bg-background">
          <img
            src={profileCircle}
            alt="Portrait of Ujjwal Devkota"
            width={768}
            height={768}
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="glass absolute bottom-6 left-0 rounded-2xl px-4 py-3 shadow-[var(--shadow-card)]"
      >
        <div className="text-xs text-muted-foreground">Currently</div>
        <div className="text-sm font-semibold">Building side projects</div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.15 }}
        className="glass absolute top-6 right-0 rounded-2xl px-4 py-3 shadow-[var(--shadow-card)]"
      >
        <div className="text-xs text-muted-foreground">Role</div>
        <div className="text-sm font-semibold gradient-text">A full-stack developer</div>
      </motion.div>
    </motion.div>
  );
}