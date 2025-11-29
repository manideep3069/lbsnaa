"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, ChevronDown, CheckCircle2, Circle, Plus, Trash2, Save, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface SyllabusNode {
    id: string;
    title: string;
    completed: boolean;
    children?: SyllabusNode[];
}

const initialData: SyllabusNode[] = [
    {
        id: "gs1",
        title: "General Studies I",
        completed: false,
        children: [
            { id: "gs1-art", title: "Indian Heritage and Culture", completed: false },
            { id: "gs1-history", title: "History of the World", completed: false },
            { id: "gs1-society", title: "Society", completed: false },
            { id: "gs1-geo", title: "Geography", completed: false },
        ],
    },
    {
        id: "gs2",
        title: "General Studies II",
        completed: false,
        children: [
            { id: "gs2-polity", title: "Governance & Constitution", completed: false },
            { id: "gs2-ir", title: "International Relations", completed: false },
            { id: "gs2-justice", title: "Social Justice", completed: false },
        ],
    },
    {
        id: "gs3",
        title: "General Studies III",
        completed: false,
        children: [
            { id: "gs3-eco", title: "Economic Development", completed: false },
            { id: "gs3-tech", title: "Technology", completed: false },
            { id: "gs3-env", title: "Environment", completed: false },
            { id: "gs3-security", title: "Security & Disaster Management", completed: false },
        ],
    },
    {
        id: "gs4",
        title: "General Studies IV",
        completed: false,
        children: [
            { id: "gs4-ethics", title: "Ethics, Integrity and Aptitude", completed: false },
        ],
    },
];

export function SyllabusTree() {
    const [data, setData] = useState<SyllabusNode[]>(initialData);
    const [expanded, setExpanded] = useState<Set<string>>(new Set(["gs1"]));
    const [isEditing, setIsEditing] = useState(false);
    const [newTopicName, setNewTopicName] = useState("");
    const [addingToId, setAddingToId] = useState<string | null>(null);

    useEffect(() => {
        const saved = localStorage.getItem("lbsnaa_syllabus");
        if (saved) {
            setData(JSON.parse(saved));
        }
    }, []);

    useEffect(() => {
        localStorage.setItem("lbsnaa_syllabus", JSON.stringify(data));
    }, [data]);

    const toggleExpand = (id: string) => {
        const newExpanded = new Set(expanded);
        if (newExpanded.has(id)) {
            newExpanded.delete(id);
        } else {
            newExpanded.add(id);
        }
        setExpanded(newExpanded);
    };

    const toggleComplete = (id: string, completed: boolean) => {
        const updateNode = (nodes: SyllabusNode[]): SyllabusNode[] => {
            return nodes.map((node) => {
                if (node.id === id) {
                    return { ...node, completed };
                }
                if (node.children) {
                    return { ...node, children: updateNode(node.children) };
                }
                return node;
            });
        };
        setData(updateNode(data));
    };

    const deleteNode = (id: string) => {
        const deleteFromNodes = (nodes: SyllabusNode[]): SyllabusNode[] => {
            return nodes
                .filter((node) => node.id !== id)
                .map((node) => ({
                    ...node,
                    children: node.children ? deleteFromNodes(node.children) : undefined,
                }));
        };
        setData(deleteFromNodes(data));
    };

    const addTopic = (parentId: string | null) => {
        if (!newTopicName.trim()) return;

        const newNode: SyllabusNode = {
            id: Date.now().toString(),
            title: newTopicName,
            completed: false,
            children: [],
        };

        if (parentId === null) {
            setData([...data, newNode]);
        } else {
            const addToNodes = (nodes: SyllabusNode[]): SyllabusNode[] => {
                return nodes.map((node) => {
                    if (node.id === parentId) {
                        return {
                            ...node,
                            children: [...(node.children || []), newNode],
                        };
                    }
                    if (node.children) {
                        return { ...node, children: addToNodes(node.children) };
                    }
                    return node;
                });
            };
            setData(addToNodes(data));
            // Auto expand parent
            setExpanded(new Set(expanded).add(parentId));
        }
        setNewTopicName("");
        setAddingToId(null);
    };

    const renderNode = (node: SyllabusNode, depth = 0) => {
        const isExpanded = expanded.has(node.id);
        const hasChildren = node.children && node.children.length > 0;
        const isAddingHere = addingToId === node.id;

        return (
            <div key={node.id} className="relative">
                <div
                    className={cn(
                        "group flex items-center gap-2 rounded-lg p-2 transition-colors hover:bg-muted/50",
                        depth > 0 && "ml-6"
                    )}
                >
                    {/* Connecting Line for children */}
                    {depth > 0 && (
                        <div className="absolute -left-4 top-0 h-full w-px bg-border group-last:h-1/2" />
                    )}
                    {depth > 0 && (
                        <div className="absolute -left-4 top-1/2 h-px w-4 bg-border" />
                    )}

                    <button
                        onClick={() => hasChildren && toggleExpand(node.id)}
                        className={cn(
                            "p-1 text-muted-foreground transition-transform hover:text-foreground",
                            !hasChildren && "opacity-0"
                        )}
                        disabled={!hasChildren}
                    >
                        {isExpanded ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                    </button>

                    <button
                        onClick={() => toggleComplete(node.id, !node.completed)}
                        className={cn(
                            "transition-colors",
                            node.completed ? "text-green-500" : "text-muted-foreground hover:text-foreground"
                        )}
                    >
                        {node.completed ? (
                            <CheckCircle2 className="h-5 w-5" />
                        ) : (
                            <Circle className="h-5 w-5" />
                        )}
                    </button>

                    <span className={cn("flex-1 text-sm font-medium", node.completed && "text-muted-foreground line-through")}>
                        {node.title}
                    </span>

                    {isEditing && (
                        <div className="flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                            <button
                                onClick={() => setAddingToId(node.id)}
                                className="text-primary hover:text-primary/80"
                                title="Add Subtopic"
                            >
                                <Plus className="h-4 w-4" />
                            </button>
                            <button
                                onClick={() => deleteNode(node.id)}
                                className="text-destructive hover:text-destructive/80"
                                title="Delete Topic"
                            >
                                <Trash2 className="h-4 w-4" />
                            </button>
                        </div>
                    )}
                </div>

                <AnimatePresence>
                    {isExpanded && node.children && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                        >
                            <div className="relative border-l border-border/50 ml-5">
                                {node.children.map((child) => renderNode(child, depth + 1))}

                                {/* Input for adding subtopic */}
                                {isAddingHere && (
                                    <div className="ml-6 flex items-center gap-2 p-2">
                                        <input
                                            autoFocus
                                            type="text"
                                            value={newTopicName}
                                            onChange={(e) => setNewTopicName(e.target.value)}
                                            onKeyDown={(e) => e.key === "Enter" && addTopic(node.id)}
                                            onBlur={() => !newTopicName && setAddingToId(null)}
                                            placeholder="Subtopic name..."
                                            className="h-8 flex-1 rounded border border-border bg-background px-2 text-sm"
                                        />
                                        <button onClick={() => addTopic(node.id)} className="text-green-500">
                                            <Save className="h-4 w-4" />
                                        </button>
                                        <button onClick={() => setAddingToId(null)} className="text-red-500">
                                            <X className="h-4 w-4" />
                                        </button>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        );
    };

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <h3 className="font-serif text-lg font-medium">Syllabus Tree</h3>
                <button
                    onClick={() => setIsEditing(!isEditing)}
                    className={cn(
                        "flex items-center gap-2 rounded-md px-3 py-1 text-xs font-medium transition-colors",
                        isEditing ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/80"
                    )}
                >
                    {isEditing ? "Done Editing" : "Edit Syllabus"}
                </button>
            </div>

            <div className="rounded-xl border border-border bg-card/50 p-4 backdrop-blur-sm">
                {data.map((node) => renderNode(node))}

                {isEditing && (
                    <div className="mt-4 border-t border-border pt-4">
                        {addingToId === "root" ? (
                            <div className="flex items-center gap-2">
                                <input
                                    autoFocus
                                    type="text"
                                    value={newTopicName}
                                    onChange={(e) => setNewTopicName(e.target.value)}
                                    onKeyDown={(e) => e.key === "Enter" && addTopic(null)}
                                    placeholder="New Subject Name..."
                                    className="h-9 flex-1 rounded border border-border bg-background px-3 text-sm"
                                />
                                <button onClick={() => addTopic(null)} className="rounded bg-primary px-3 py-1 text-xs text-primary-foreground">
                                    Add
                                </button>
                                <button onClick={() => setAddingToId(null)} className="text-muted-foreground">
                                    Cancel
                                </button>
                            </div>
                        ) : (
                            <button
                                onClick={() => setAddingToId("root")}
                                className="flex w-full items-center justify-center gap-2 rounded-lg border border-dashed border-border p-2 text-sm text-muted-foreground hover:bg-muted/50"
                            >
                                <Plus className="h-4 w-4" />
                                Add New Subject
                            </button>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
