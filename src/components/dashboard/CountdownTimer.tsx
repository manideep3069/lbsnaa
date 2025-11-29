"use client";

import { Card } from "@/components/ui/card";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Edit2, Save, X } from "lucide-react";

// Default: May 24, 2026 (Prelims)
const DEFAULT_TARGET = "2026-05-24T09:30:00";

export function CountdownTimer() {
    const [targetDate, setTargetDate] = useState<Date | null>(null);
    const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
    const [isEditing, setIsEditing] = useState(false);
    const [editValue, setEditValue] = useState("");

    useEffect(() => {
        // Load from local storage or use default
        const saved = localStorage.getItem("lbsnaa_target_date");
        const date = saved ? new Date(saved) : new Date(DEFAULT_TARGET);
        setTargetDate(date);
        setEditValue(date.toISOString().split("T")[0]);
    }, []);

    useEffect(() => {
        if (!targetDate) return;

        const timer = setInterval(() => {
            const now = new Date();
            const difference = targetDate.getTime() - now.getTime();

            if (difference > 0) {
                setTimeLeft({
                    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
                    minutes: Math.floor((difference / 1000 / 60) % 60),
                    seconds: Math.floor((difference / 1000) % 60),
                });
            } else {
                setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
            }
        }, 1000);

        return () => clearInterval(timer);
    }, [targetDate]);

    const handleSave = () => {
        if (editValue) {
            const newDate = new Date(editValue + "T09:30:00");
            setTargetDate(newDate);
            localStorage.setItem("lbsnaa_target_date", newDate.toISOString());
            setIsEditing(false);
        }
    };

    if (!targetDate) return null;

    return (
        <Card className="relative flex flex-col items-center justify-center gap-4 border-primary/20 bg-gradient-to-br from-primary/5 to-transparent p-6 text-center group">
            <button
                onClick={() => setIsEditing(!isEditing)}
                className="absolute right-2 top-2 opacity-0 transition-opacity group-hover:opacity-100"
                title="Edit Target Date"
            >
                <Edit2 className="h-4 w-4 text-muted-foreground hover:text-primary" />
            </button>

            <AnimatePresence mode="wait">
                {isEditing ? (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="flex items-center gap-2"
                    >
                        <input
                            type="date"
                            value={editValue}
                            onChange={(e) => setEditValue(e.target.value)}
                            className="rounded border border-border bg-background px-2 py-1 text-foreground"
                        />
                        <button onClick={handleSave} className="text-green-500 hover:text-green-400">
                            <Save className="h-5 w-5" />
                        </button>
                        <button onClick={() => setIsEditing(false)} className="text-red-500 hover:text-red-400">
                            <X className="h-5 w-5" />
                        </button>
                    </motion.div>
                ) : (
                    <motion.h3
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="font-serif text-sm font-medium text-muted-foreground tracking-widest uppercase md:text-base"
                    >
                        Mission: {targetDate.toLocaleDateString(undefined, { month: 'long', year: 'numeric' })}
                    </motion.h3>
                )}
            </AnimatePresence>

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
