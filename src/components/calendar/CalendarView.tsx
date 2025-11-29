"use client";

import { useState, useEffect } from "react";
import {
    format,
    startOfMonth,
    endOfMonth,
    startOfWeek,
    endOfWeek,
    eachDayOfInterval,
    isSameMonth,
    isSameDay,
    addMonths,
    subMonths,
    isToday
} from "date-fns";
import { ChevronLeft, ChevronRight, Plus, Trash2, Bell } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface Reminder {
    id: string;
    date: string; // ISO date string YYYY-MM-DD
    text: string;
    completed: boolean;
}

export function CalendarView() {
    const [currentMonth, setCurrentMonth] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState(new Date());
    const [reminders, setReminders] = useState<Reminder[]>([]);
    const [newReminder, setNewReminder] = useState("");

    // Load reminders from localStorage
    useEffect(() => {
        const saved = localStorage.getItem("lbsnaa_reminders");
        if (saved) {
            setReminders(JSON.parse(saved));
        }
    }, []);

    // Save reminders to localStorage
    useEffect(() => {
        localStorage.setItem("lbsnaa_reminders", JSON.stringify(reminders));
    }, [reminders]);

    const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));
    const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));

    const days = eachDayOfInterval({
        start: startOfWeek(startOfMonth(currentMonth)),
        end: endOfWeek(endOfMonth(currentMonth)),
    });

    const handleAddReminder = () => {
        if (!newReminder.trim()) return;
        const reminder: Reminder = {
            id: Date.now().toString(),
            date: format(selectedDate, "yyyy-MM-dd"),
            text: newReminder,
            completed: false,
        };
        setReminders([...reminders, reminder]);
        setNewReminder("");
    };

    const handleDeleteReminder = (id: string) => {
        setReminders(reminders.filter((r) => r.id !== id));
    };

    const toggleReminder = (id: string) => {
        setReminders(
            reminders.map((r) =>
                r.id === id ? { ...r, completed: !r.completed } : r
            )
        );
    };

    const selectedDateReminders = reminders.filter(
        (r) => r.date === format(selectedDate, "yyyy-MM-dd")
    );

    return (
        <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">
            <Card className="p-6 border-primary/10 bg-card/50 backdrop-blur-sm">
                <div className="mb-6 flex items-center justify-between">
                    <h2 className="font-serif text-2xl font-bold text-primary">
                        {format(currentMonth, "MMMM yyyy")}
                    </h2>
                    <div className="flex gap-2">
                        <button onClick={prevMonth} className="rounded-full p-2 hover:bg-muted">
                            <ChevronLeft className="h-5 w-5" />
                        </button>
                        <button onClick={nextMonth} className="rounded-full p-2 hover:bg-muted">
                            <ChevronRight className="h-5 w-5" />
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-7 gap-1 text-center text-sm font-medium text-muted-foreground mb-2">
                    {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                        <div key={day} className="py-2">{day}</div>
                    ))}
                </div>

                <div className="grid grid-cols-7 gap-1">
                    {days.map((day, dayIdx) => {
                        const isSelected = isSameDay(day, selectedDate);
                        const isCurrentMonth = isSameMonth(day, currentMonth);
                        const hasReminders = reminders.some(r => r.date === format(day, "yyyy-MM-dd"));

                        return (
                            <button
                                key={day.toString()}
                                onClick={() => setSelectedDate(day)}
                                className={cn(
                                    "relative flex h-14 flex-col items-center justify-center rounded-lg text-sm transition-all hover:bg-muted/50",
                                    !isCurrentMonth && "text-muted-foreground/30",
                                    isToday(day) && "font-bold text-primary ring-1 ring-primary/50",
                                    isSelected && "bg-primary text-primary-foreground hover:bg-primary/90",
                                )}
                            >
                                <span>{format(day, "d")}</span>
                                {hasReminders && (
                                    <span className={cn(
                                        "mt-1 h-1 w-1 rounded-full",
                                        isSelected ? "bg-primary-foreground" : "bg-primary"
                                    )} />
                                )}
                            </button>
                        );
                    })}
                </div>
            </Card>

            <Card className="flex flex-col p-6 border-primary/10 bg-card/50 backdrop-blur-sm h-[500px]">
                <div className="mb-4">
                    <h3 className="font-serif text-xl font-bold">
                        {format(selectedDate, "EEEE, MMMM do")}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                        {selectedDateReminders.length} reminders
                    </p>
                </div>

                <div className="flex-1 overflow-y-auto space-y-3 pr-2">
                    <AnimatePresence>
                        {selectedDateReminders.length === 0 ? (
                            <div className="flex h-full flex-col items-center justify-center text-muted-foreground opacity-50">
                                <Bell className="mb-2 h-8 w-8" />
                                <p>No reminders set</p>
                            </div>
                        ) : (
                            selectedDateReminders.map((reminder) => (
                                <motion.div
                                    key={reminder.id}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, height: 0 }}
                                    className={cn(
                                        "flex items-center justify-between rounded-lg border border-border p-3 transition-colors",
                                        reminder.completed ? "bg-muted/50 opacity-60" : "bg-card"
                                    )}
                                >
                                    <div className="flex items-center gap-3">
                                        <button
                                            onClick={() => toggleReminder(reminder.id)}
                                            className={cn(
                                                "h-4 w-4 rounded-full border border-primary transition-colors",
                                                reminder.completed && "bg-primary"
                                            )}
                                        />
                                        <span className={cn("text-sm", reminder.completed && "line-through")}>
                                            {reminder.text}
                                        </span>
                                    </div>
                                    <button
                                        onClick={() => handleDeleteReminder(reminder.id)}
                                        className="text-destructive opacity-0 transition-opacity group-hover:opacity-100 hover:opacity-100"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </button>
                                </motion.div>
                            ))
                        )}
                    </AnimatePresence>
                </div>

                <div className="mt-4 flex gap-2">
                    <input
                        type="text"
                        value={newReminder}
                        onChange={(e) => setNewReminder(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && handleAddReminder()}
                        placeholder="Add reminder..."
                        className="flex-1 rounded-md border border-border bg-background px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                    <button
                        onClick={handleAddReminder}
                        className="rounded-md bg-primary p-2 text-primary-foreground hover:bg-primary/90"
                    >
                        <Plus className="h-5 w-5" />
                    </button>
                </div>
            </Card>
        </div>
    );
}
