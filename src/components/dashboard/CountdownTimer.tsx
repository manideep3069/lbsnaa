"use client";

import { Card } from "@/components/ui/card";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

// Target date: May 24, 2026 (Prelims)
const TARGET_DATE = new Date("2026-05-24T09:30:00");

export function CountdownTimer() {
    const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

    useEffect(() => {
        const timer = setInterval(() => {
            const now = new Date();
            const difference = TARGET_DATE.getTime() - now.getTime();

            if (difference > 0) {
                setTimeLeft({
                    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
                    minutes: Math.floor((difference / 1000 / 60) % 60),
                    seconds: Math.floor((difference / 1000) % 60),
                });
            }
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    return (
        <Card className="flex flex-col items-center justify-center gap-4 border-primary/20 bg-gradient-to-br from-primary/5 to-transparent p-6 text-center">
            <h3 className="font-serif text-sm font-medium text-muted-foreground tracking-widest uppercase md:text-base">Mission: Prelims 2026</h3>

            <div className="flex flex-wrap items-baseline justify-center gap-2 font-mono text-primary md:gap-4">
                <div className="flex flex-col items-center">
                    <span className="text-3xl font-bold md:text-5xl">{timeLeft.days}</span>
                    <span className="text-[10px] text-muted-foreground uppercase tracking-wider md:text-xs">Days</span>
                </div>
                <span className="animate-pulse text-2xl md:text-3xl">:</span>
                <div className="flex flex-col items-center">
                    <span className="text-3xl font-bold md:text-5xl">{timeLeft.hours.toString().padStart(2, '0')}</span>
                    <span className="text-[10px] text-muted-foreground uppercase tracking-wider md:text-xs">Hrs</span>
                </div>
                <span className="animate-pulse text-2xl md:text-3xl">:</span>
                <div className="flex flex-col items-center">
                    <span className="text-3xl font-bold md:text-5xl">{timeLeft.minutes.toString().padStart(2, '0')}</span>
                    <span className="text-[10px] text-muted-foreground uppercase tracking-wider md:text-xs">Mins</span>
                </div>
                <span className="animate-pulse text-2xl md:text-3xl">:</span>
                <div className="flex flex-col items-center">
                    <motion.span
                        key={timeLeft.seconds}
                        initial={{ scale: 1.1, color: "#ef4444" }}
                        animate={{ scale: 1, color: "#ef4444" }}
                        className="text-3xl font-bold text-red-500 md:text-5xl"
                    >
                        {timeLeft.seconds.toString().padStart(2, '0')}
                    </motion.span>
                    <span className="text-[10px] text-muted-foreground uppercase tracking-wider md:text-xs">Secs</span>
                </div>
            </div>

            <div className="mt-2 flex gap-2">
                <span className="inline-flex h-2 w-2 animate-ping rounded-full bg-red-500 opacity-75"></span>
                <span className="text-xs font-medium text-red-400">LIVE COUNTDOWN</span>
            </div>
        </Card>
    );
}
