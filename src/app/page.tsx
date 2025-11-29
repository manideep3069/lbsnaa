import { CountdownTimer } from "@/components/dashboard/CountdownTimer";
import { QuoteOfTheDay } from "@/components/dashboard/QuoteOfTheDay";

export default function Home() {
  return (
    <div className="space-y-8">
      <header className="flex flex-col gap-2">
        <h1 className="font-serif text-3xl font-bold text-foreground md:text-4xl">
          War Room
        </h1>
        <p className="text-muted-foreground">
          Welcome back, Officer. Your command center is ready.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <div className="col-span-full lg:col-span-2">
          <QuoteOfTheDay />
        </div>
        <div className="col-span-full lg:col-span-1">
          <CountdownTimer />
        </div>
      </div>

      {/* Placeholder for future widgets */}
      <div className="grid gap-6 md:grid-cols-3">
        <div className="h-40 rounded-xl border border-border bg-card/50 p-6 backdrop-blur-sm">
          <h3 className="font-serif text-lg font-medium">Today's Targets</h3>
          <p className="mt-2 text-sm text-muted-foreground">No active targets set.</p>
        </div>
        <div className="h-40 rounded-xl border border-border bg-card/50 p-6 backdrop-blur-sm">
          <h3 className="font-serif text-lg font-medium">Syllabus Progress</h3>
          <p className="mt-2 text-sm text-muted-foreground">0% Completed</p>
        </div>
        <div className="h-40 rounded-xl border border-border bg-card/50 p-6 backdrop-blur-sm">
          <h3 className="font-serif text-lg font-medium">Mental Fortitude</h3>
          <p className="mt-2 text-sm text-muted-foreground">Log your mood.</p>
        </div>
      </div>
    </div>
  );
}
