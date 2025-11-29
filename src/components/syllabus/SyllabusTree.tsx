"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { ChevronRight, ChevronDown, CheckCircle2, Circle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface SyllabusNode {
    id: string;
    title: string;
    completed: boolean;
    children?: SyllabusNode[];
}

const initialSyllabus: SyllabusNode[] = [
    {
        id: "gs1",
        title: "General Studies I",
        completed: false,
        children: [
            { id: "art", title: "Indian Heritage and Culture", completed: true },
            { id: "history", title: "History of the World", completed: false },
            { id: "geography", title: "Geography of the World", completed: false },
            { id: "society", title: "Indian Society", completed: false },
        ],
    },
    {
        id: "gs2",
        title: "General Studies II",
        completed: false,
        children: [
            { id: "polity", title: "Governance & Constitution", completed: false },
            { id: "ir", title: "International Relations", completed: false },
            { id: "social_justice", title: "Social Justice", completed: false },
        ],
    },
    {
        id: "gs3",
        title: "General Studies III",
        completed: false,
        children: [
            { id: "economy", title: "Economic Development", completed: false },
            { id: "env", title: "Environment & Ecology", completed: false },
            { id: "security", title: "Internal Security", completed: false },
        ],
    },
    {
        id: "gs4",
        title: "General Studies IV",
        completed: false,
        children: [
            { id: "ethics", title: "Ethics, Integrity and Aptitude", completed: false },
        ],
    },
];

const TreeNode = ({ node, level = 0 }: { node: SyllabusNode; level?: number }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [isCompleted, setIsCompleted] = useState(node.completed);

    const toggleComplete = (e: React.MouseEvent) => {
        e.stopPropagation();
        setIsCompleted(!isCompleted);
    };

    const hasChildren = node.children && node.children.length > 0;

    return (
        <div className="select-none">
            <div
                className={cn(
                    "flex cursor-pointer items-center gap-2 rounded-lg py-2 transition-colors hover:bg-muted/50",
                    level === 0 ? "px-2" : "pl-8 pr-2"
                )}
                onClick={() => setIsOpen(!isOpen)}
            >
                <button
                    onClick={toggleComplete}
                    className={cn(
                        "transition-colors hover:text-primary",
                        isCompleted ? "text-primary" : "text-muted-foreground"
                    )}
                >
                    {isCompleted ? <CheckCircle2 size={18} /> : <Circle size={18} />}
                </button>

                <span className={cn("flex-1 font-medium", isCompleted && "text-muted-foreground")}>
                    {node.title}
                </span>

                {hasChildren && (
                    <span className="text-muted-foreground">
                        {isOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                    </span>
                )}
            </div>

            <AnimatePresence>
                {isOpen && hasChildren && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="relative ml-4 overflow-hidden border-l border-border pl-4"
                    >
                        {node.children!.map((child) => (
                            <TreeNode key={child.id} node={child} level={level + 1} />
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export function SyllabusTree() {
    return (
        <Card className="p-6">
            <div className="space-y-2">
                {initialSyllabus.map((node) => (
                    <TreeNode key={node.id} node={node} />
                ))}
            </div>
        </Card>
    );
}
