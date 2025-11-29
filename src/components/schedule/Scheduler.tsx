"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Plus, Trash2, Battery, BatteryWarning } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

type TaskType = "GS" | "Optional" | "CSAT" | "Current Affairs";

interface Task {
    id: string;
    title: string;
    type: TaskType;
    duration: string;
    completed: boolean;
}

const initialTasks: Task[] = [
    { id: "1", title: "The Hindu Analysis", type: "Current Affairs", duration: "1h", completed: false },
    { id: "2", title: "Polity: Laxmikanth Ch 1-3", type: "GS", duration: "2h", completed: false },
    { id: "3", title: "Optional Subject: Paper 1", type: "Optional", duration: "3h", completed: false },
];

export function Scheduler() {
    const [tasks, setTasks] = useState<Task[]>(initialTasks);
    const [burnoutMode, setBurnoutMode] = useState(false);
    const [newTask, setNewTask] = useState("");

    const toggleTask = (id: string) => {
        setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
    };

    const addTask = () => {
        if (!newTask.trim()) return;
        const task: Task = {
            id: Date.now().toString(),
            title: newTask,
            type: "GS",
            duration: "1h",
            completed: false,
        };
        setTasks([...tasks, task]);
        setNewTask("");
    };

    const deleteTask = (id: string) => {
        setTasks(tasks.filter(t => t.id !== id));
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between rounded-xl border border-border bg-card/50 p-4 backdrop-blur-sm">
                <div className="flex items-center gap-3">
                    {burnoutMode ? (
                        <BatteryWarning className="text-destructive" />
                    ) : (
                        <Battery className="text-primary" />
                    )}
                    <div>
                        <h3 className="font-medium text-foreground">
                            {burnoutMode ? "Recovery Protocol Active" : "Standard Operations"}
                        </h3>
                        <p className="text-xs text-muted-foreground">
                            {burnoutMode ? "Focus on light revision and rest." : "Full intensity schedule enabled."}
                        </p>
                    </div>
                </div>
                <Switch checked={burnoutMode} onCheckedChange={setBurnoutMode} />
            </div>

            <div className="space-y-4">
                <div className="flex gap-2">
                    <input
                        type="text"
                        value={newTask}
                        onChange={(e) => setNewTask(e.target.value)}
                        placeholder="Add new directive..."
                        className="flex-1 rounded-lg border border-border bg-background px-4 py-2 text-sm focus:border-primary focus:outline-none"
                        onKeyDown={(e) => e.key === "Enter" && addTask()}
                    />
                    <button
                        onClick={addTask}
                        className="flex items-center justify-center rounded-lg bg-primary px-4 text-primary-foreground hover:bg-primary/90"
                    >
                        <Plus size={20} />
                    </button>
                </div>

                <div className="space-y-3">
                    <AnimatePresence mode="popLayout">
                        {tasks.map((task) => (
                            <motion.div
                                key={task.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, x: -10 }}
                                layout
                            >
                                <Card className={cn(
                                    "flex items-center justify-between p-4 transition-all",
                                    task.completed ? "opacity-50" : "",
                                    burnoutMode && task.type === "Optional" ? "border-destructive/50 bg-destructive/5" : ""
                                )}>
                                    <div className="flex items-center gap-4">
                                        <div
                                            className={cn(
                                                "h-5 w-5 cursor-pointer rounded border border-primary transition-colors",
                                                task.completed ? "bg-primary" : "bg-transparent"
                                            )}
                                            onClick={() => toggleTask(task.id)}
                                        />
                                        <div>
                                            <p className={cn(
                                                "font-medium",
                                                task.completed && "line-through text-muted-foreground"
                                            )}>
                                                {task.title}
                                            </p>
                                            <div className="flex gap-2 text-xs text-muted-foreground">
                                                <span className="rounded bg-secondary px-1.5 py-0.5">{task.type}</span>
                                                <span>{task.duration}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => deleteTask(task.id)}
                                        className="text-muted-foreground hover:text-destructive"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </Card>
                                {burnoutMode && task.type === "Optional" && !task.completed && (
                                    <p className="mt-1 text-xs text-destructive/80 pl-4">
                                        * Recommendation: Defer this task in Recovery Mode.
                                    </p>
                                )}
                            </motion.div>
                        ))}
                    </AnimatePresence>
                    {tasks.length === 0 && (
                        <p className="text-center text-sm text-muted-foreground">No active directives.</p>
                    )}
                </div>
            </div>
        </div>
    );
}
