import { CalendarView } from "@/components/calendar/CalendarView";

export default function CalendarPage() {
    return (
        <div className="mx-auto max-w-6xl space-y-8">
            <header className="flex flex-col gap-2">
                <h1 className="font-serif text-3xl font-bold text-foreground md:text-4xl">
                    Strategic Calendar
                </h1>
                <p className="text-muted-foreground">
                    "A plan is nothing; planning is everything."
                </p>
            </header>

            <CalendarView />
        </div>
    );
}
