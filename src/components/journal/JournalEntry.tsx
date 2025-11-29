"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Save } from "lucide-react";

export function JournalEntry() {
    const [entry, setEntry] = useState("");

    return (
        <Card className="flex h-full flex-col p-6">
            <div className="mb-4 flex items-center justify-between">
                <h3 className="font-serif text-lg font-medium">Daily Reflection</h3>
                <button className="flex items-center gap-2 text-sm text-primary hover:text-primary/80">
                    <Save size={16} />
                    Save Entry
                </button>
            </div>

            <textarea
                value={entry}
                onChange={(e) => setEntry(e.target.value)}
                placeholder="What would an officer do today? Reflect on your progress..."
                className="flex-1 resize-none rounded-lg border border-border bg-background/50 p-4 text-sm leading-relaxed focus:border-primary focus:outline-none"
            />

            <div className="mt-4 flex gap-2">
                {["😤 Determined", "😌 Calm", "😫 Exhausted", "🤩 Inspired"].map((mood) => (
                    <button
                        key={mood}
                        className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground hover:border-primary hover:text-primary"
                    >
                        {mood}
                    </button>
                ))}
            </div>
        </Card>
    );
}
