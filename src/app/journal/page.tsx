import { FocusTimer } from "@/components/journal/FocusTimer";
import { JournalEntry } from "@/components/journal/JournalEntry";
import { StreakFire } from "@/components/journal/StreakFire";
import { BurnJournal } from "@/components/journal/BurnJournal";

export default function JournalPage() {
    return (
        <div className="mx-auto max-w-5xl space-y-8">
            <header className="flex flex-col gap-2">
                <h1 className="font-serif text-3xl font-bold text-foreground md:text-4xl">
                    Officer's Log
                </h1>
                <p className="text-muted-foreground">
                    "Emotional resilience is the hallmark of a true leader."
                </p>
            </header>

            <div className="grid gap-8 md:grid-cols-[1fr_2fr]">
                <div className="space-y-6">
                    <FocusTimer />
                    <div className="rounded-xl border border-border bg-card/50 p-6 backdrop-blur-sm">
                        <h3 className="font-serif text-lg font-medium">Streak</h3>
                        <div className="mt-4 flex items-end gap-2">
                            <span className="text-4xl font-bold text-primary">12</span>
                            <span className="mb-1 text-muted-foreground">Days</span>
                            <StreakFire />
                        </div>
                        <p className="mt-2 text-xs text-muted-foreground">Consistency is key.</p>
                    </div>
                    <BurnJournal />
                </div>

                <div className="h-[500px]">
                    <JournalEntry />
                </div>
            </div>
        </div>
    );
}
