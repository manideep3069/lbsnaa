"use client";

import { Card } from "@/components/ui/card";
import { Quote } from "lucide-react";
import { useEffect, useState } from "react";
import { quotes } from "@/lib/quotes";

export function QuoteOfTheDay() {
    const [quote, setQuote] = useState(quotes[0]);

    useEffect(() => {
        // Simple daily rotation based on date
        const dayOfYear = Math.floor((new Date().getTime() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 1000 / 60 / 60 / 24);
        setQuote(quotes[dayOfYear % quotes.length]);
    }, []);

    return (
        <Card className="relative overflow-hidden border-primary/20 bg-gradient-to-br from-primary/5 to-transparent">
            <div className="absolute -right-4 -top-4 text-primary/10">
                <Quote size={120} />
            </div>
            <div className="relative z-10 flex flex-col gap-4">
                <h3 className="font-serif text-lg font-medium text-primary">Daily Briefing</h3>
                <blockquote className="space-y-2">
                    <p className="font-serif text-2xl italic leading-relaxed text-foreground">
                        "{quote.text}"
                    </p>
                    <footer className="text-sm font-medium text-muted-foreground">
                        — {quote.author}
                    </footer>
                </blockquote>
            </div>
        </Card>
    );
}
