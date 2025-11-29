"use client";

import { Flame } from "lucide-react";
import { motion } from "framer-motion";

export function StreakFire() {
    return (
        <motion.div
            animate={{
                scale: [1, 1.2, 1],
                opacity: [0.8, 1, 0.8],
            }}
            transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
            }}
            className="mb-2 ml-2 text-orange-500"
        >
            <Flame size={32} fill="currentColor" />
        </motion.div>
    );
}
