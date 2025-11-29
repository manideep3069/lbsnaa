import { SyllabusTree } from "@/components/syllabus/SyllabusTree";

export default function SyllabusPage() {
    return (
        <div className="mx-auto max-w-4xl space-y-8">
            <header className="flex flex-col gap-2">
                <h1 className="font-serif text-3xl font-bold text-foreground md:text-4xl">
                    Syllabus Atlas
                </h1>
                <p className="text-muted-foreground">
                    "The syllabus is your bible. Know it by heart."
                </p>
            </header>

            <div className="grid gap-8 md:grid-cols-[2fr_1fr]">
                <div className="space-y-6">
                    <SyllabusTree />
                </div>

                <div className="space-y-6">
                    <div className="rounded-xl border border-border bg-card/50 p-6 backdrop-blur-sm">
                        <h3 className="font-serif text-lg font-medium">Progress Overview</h3>
                        <div className="mt-4 space-y-4">
                            <div>
                                <div className="mb-1 flex justify-between text-sm">
                                    <span>GS I</span>
                                    <span>25%</span>
                                </div>
                                <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                                    <div className="h-full w-1/4 bg-primary" />
                                </div>
                            </div>
                            <div>
                                <div className="mb-1 flex justify-between text-sm">
                                    <span>GS II</span>
                                    <span>0%</span>
                                </div>
                                <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                                    <div className="h-full w-0 bg-primary" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
