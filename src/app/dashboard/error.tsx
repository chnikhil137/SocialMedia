"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { AlertTriangle } from "lucide-react";

export default function ErrorBoundary({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        // Log the error to an error reporting service
        console.error(error);
    }, [error]);

    return (
        <div className="flex h-[calc(100vh-4rem)] flex-col items-center justify-center p-4 text-center">
            <div className="bg-red-500/10 p-4 rounded-full mb-6 border border-red-500/20">
                <AlertTriangle className="h-10 w-10 text-red-500" />
            </div>
            <h2 className="text-2xl font-bold bg-gradient-to-r from-red-400 to-orange-500 bg-clip-text text-transparent mb-2">
                Something went wrong!
            </h2>
            <p className="text-slate-400 max-w-md mb-8">
                An unexpected error occurred while loading this section. Our team has been notified.
            </p>
            <div className="flex gap-4">
                <Button
                    onClick={() => reset()}
                    className="bg-slate-800 hover:bg-slate-700 text-white"
                >
                    Try again
                </Button>
            </div>
        </div>
    );
}
