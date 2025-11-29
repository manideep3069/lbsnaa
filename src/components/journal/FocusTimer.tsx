"use client";

import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Play, Pause, RotateCcw, Headphones } from "lucide-react";
import { cn } from "@/lib/utils";

export function FocusTimer() {
    const [timeLeft, setTimeLeft] = useState(25 * 60);
    const [isActive, setIsActive] = useState(false);
    const [mode, setMode] = useState<"focus" | "break">("focus");

    const [isEditing, setIsEditing] = useState(false);
    const [customTime, setCustomTime] = useState("25");

    useEffect(() => {
        let interval: NodeJS.Timeout;

        if (isActive && timeLeft > 0) {
            interval = setInterval(() => {
                setTimeLeft((time) => time - 1);
            }, 1000);
        } else if (timeLeft === 0) {
            setIsActive(false);
            // Play sound here
        }

        return () => clearInterval(interval);
    }, [isActive, timeLeft]);

    const toggleTimer = () => setIsActive(!isActive);

    const resetTimer = () => {
        setIsActive(false);
        setTimeLeft(parseInt(customTime) * 60);
    };

    const handleTimeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value.replace(/[^0-9]/g, "");
        setCustomTime(val);
    };

    const handleTimeBlur = () => {
        setIsEditing(false);
        const mins = parseInt(customTime) || 25;
        setCustomTime(mins.toString());
        setTimeLeft(mins * 60);
    };

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
    };

    return (
        <Card className="flex flex-col items-center p-6">
            <div className="mb-4 flex items-center gap-2 text-primary">
                <Headphones size={20} />
                <span className="font-medium">Focus Foundry</span>
            </div>

            {isEditing ? (
                <div className="mb-8 flex items-center gap-2 text-6xl font-bold tracking-wider text-foreground font-mono">
                    <input
                        autoFocus
                        type="text"
                        value={customTime}
                        onChange={handleTimeChange}
                        onBlur={handleTimeBlur}
                        onKeyDown={(e) => e.key === "Enter" && handleTimeBlur()}
                        className="w-32 bg-transparent text-center focus:outline-none"
                    />
                    <span className="text-2xl text-muted-foreground">min</span>
                </div>
            ) : (
                <div
                    onClick={() => { setIsEditing(true); setIsActive(false); }}
                    className="mb-8 cursor-pointer text-6xl font-bold tracking-wider text-foreground font-mono hover:text-primary transition-colors"
                    title="Click to edit duration"
                >
                    {formatTime(timeLeft)}
                </div>
            )}

            <div className="flex gap-4">
                <button
                    onClick={toggleTimer}
                    className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform hover:scale-105 active:scale-95"
                >
                    {isActive ? <Pause size={24} /> : <Play size={24} className="ml-1" />}
                </button>
                <button
                    onClick={resetTimer}
                    className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-secondary-foreground transition-transform hover:scale-105 active:scale-95"
                >
                    <RotateCcw size={20} />
                </button>
            </div>

            <div className="mt-6 flex gap-2">
                <button
                    onClick={() => { setMode("focus"); setTimeLeft(25 * 60); setIsActive(false); }}
                    className={cn(
                        "rounded px-3 py-1 text-xs font-medium transition-colors",
                        mode === "focus" ? "bg-primary/20 text-primary" : "text-muted-foreground hover:text-foreground"
                    )}
                >
                    Deep Work
                </button>
                <button
                    onClick={() => { setMode("break"); setTimeLeft(5 * 60); setIsActive(false); }}
                    className={cn(
                        "rounded px-3 py-1 text-xs font-medium transition-colors",
                        mode === "break" ? "bg-primary/20 text-primary" : "text-muted-foreground hover:text-foreground"
                    )}
                >
                    Short Break
                </button>
            </div>
        </Card>
    );
}
