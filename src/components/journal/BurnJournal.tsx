import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Flame, Trash2 } from "lucide-react";
import { Card } from "@/components/ui/card";

export function BurnJournal() {
    const [text, setText] = useState("");
    const [isBurning, setIsBurning] = useState(false);

    const handleBurn = () => {
        if (!text.trim()) return;
        setIsBurning(true);
        setTimeout(() => {
            setText("");
            setIsBurning(false);
        }, 2000);
    };

    return (
        <Card className="relative overflow-hidden border-destructive/20 bg-gradient-to-br from-destructive/5 to-transparent p-6">
            <div className="mb-4 flex items-center gap-2">
                <Flame className="h-5 w-5 text-destructive" />
                <h3 className="font-serif text-lg font-medium text-destructive">Burn Journal</h3>
            </div>

            <p className="mb-4 text-sm text-muted-foreground">
                Write down your fears, doubts, or negative thoughts. Then burn them away.
            </p>

            <div className="relative">
                <AnimatePresence>
                    {isBurning && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1.5 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 z-10 flex items-center justify-center bg-background/80 backdrop-blur-sm"
                        >
                            <div className="relative">
                                <motion.div
                                    animate={{
                                        scale: [1, 1.2, 1],
                                        rotate: [0, 5, -5, 0],
                                    }}
                                    transition={{ duration: 0.5, repeat: Infinity }}
                                >
                                    <Flame className="h-32 w-32 text-orange-500" fill="currentColor" />
                                </motion.div>
                                <motion.div
                                    initial={{ y: 0, opacity: 1 }}
                                    animate={{ y: -100, opacity: 0 }}
                                    transition={{ duration: 1.5 }}
                                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-4xl"
                                >
                                    🔥
                                </motion.div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                <textarea
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="I am worried about..."
                    className="min-h-[150px] w-full resize-none rounded-md border border-border bg-background/50 p-4 text-sm focus:border-destructive focus:outline-none focus:ring-1 focus:ring-destructive"
                    disabled={isBurning}
                />
            </div>

            <div className="mt-4 flex justify-end">
                <button
                    onClick={handleBurn}
                    disabled={!text.trim() || isBurning}
                    className="flex items-center gap-2 rounded-md bg-destructive px-4 py-2 text-sm font-medium text-destructive-foreground transition-colors hover:bg-destructive/90 disabled:opacity-50"
                >
                    <Flame className="h-4 w-4" />
                    Burn It
                </button>
            </div>
        </Card>
    );
}
