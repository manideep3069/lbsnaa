"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface SwitchProps extends React.HTMLAttributes<HTMLDivElement> {
    checked: boolean;
    onCheckedChange: (checked: boolean) => void;
}

export function Switch({ checked, onCheckedChange, className, ...props }: SwitchProps) {
    return (
        <div
            className={cn(
                "relative h-6 w-11 cursor-pointer rounded-full transition-colors",
                checked ? "bg-primary" : "bg-muted",
                className
            )}
            onClick={() => onCheckedChange(!checked)}
            {...props}
        >
            <motion.div
                className="absolute top-1 h-4 w-4 rounded-full bg-background shadow-sm"
                initial={false}
                animate={{ x: checked ? 22 : 2 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
            />
        </div>
    );
}
