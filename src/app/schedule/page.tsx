import { Scheduler } from "@/components/schedule/Scheduler";

export default function SchedulePage() {
    return (
        <div className="mx-auto max-w-3xl space-y-8">
            <header className="flex flex-col gap-2">
                <h1 className="font-serif text-3xl font-bold text-foreground md:text-4xl">
                    Adaptive Chronometer
                </h1>
                <p className="text-muted-foreground">
                    "Time is the scarcest resource and unless it is managed nothing else can be managed."
                </p>
            </header>

            <Scheduler />
        </div>
    );
}
