"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Flame, Calendar as CalendarIcon, Award, Trophy } from "lucide-react";

// Mock Data for heatmap (last 30 days)
const generateHeatmapData = () => {
    const data = [];
    const today = new Date();
    for (let i = 30; i >= 0; i--) {
        const d = new Date(today);
        d.setDate(d.getDate() - i);
        // Randomize posts 0-3
        const posts = Math.floor(Math.random() * 4);
        data.push({
            date: d,
            posts,
            level: posts === 0 ? 0 : posts === 1 ? 1 : posts === 2 ? 2 : 3
        });
    }
    return data;
};

const heatmapData = generateHeatmapData();

export default function ConsistencyPage() {
    const currentStreak = 12;
    const longestStreak = 24;
    const avgPostsPerWeek = 5.2;

    const getHeatmapColor = (level: number) => {
        switch (level) {
            case 0: return 'bg-slate-800/50 border-slate-700/50';
            case 1: return 'bg-purple-900/50 border-purple-800';
            case 2: return 'bg-purple-600 border-purple-500';
            case 3: return 'bg-pink-500 border-pink-400';
            default: return 'bg-slate-800/50 border-slate-700/50';
        }
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">Consistency & Streaks</h1>
                <p className="text-slate-400 mt-1">Track your posting habits to keep the algorithm happy.</p>
            </div>

            <div className="grid gap-4 md:grid-cols-4">
                <Card className="bg-gradient-to-br from-orange-500/10 to-red-500/10 border-orange-500/20">
                    <CardContent className="p-6 flex flex-col items-center text-center">
                        <div className="p-3 bg-orange-500/20 rounded-full mb-3">
                            <Flame className="w-6 h-6 text-orange-400" />
                        </div>
                        <h3 className="text-sm font-medium text-slate-400">Current Streak</h3>
                        <div className="text-3xl font-bold text-orange-400 mt-1">{currentStreak} <span className="text-lg">days</span></div>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="p-6 flex flex-col items-center text-center">
                        <div className="p-3 bg-yellow-500/10 rounded-full mb-3">
                            <Trophy className="w-6 h-6 text-yellow-400" />
                        </div>
                        <h3 className="text-sm font-medium text-slate-400">Longest Streak</h3>
                        <div className="text-3xl font-bold text-slate-200 mt-1">{longestStreak} <span className="text-lg">days</span></div>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="p-6 flex flex-col items-center text-center">
                        <div className="p-3 bg-blue-500/10 rounded-full mb-3">
                            <CalendarIcon className="w-6 h-6 text-blue-400" />
                        </div>
                        <h3 className="text-sm font-medium text-slate-400">Posting Frequency</h3>
                        <div className="text-3xl font-bold text-slate-200 mt-1">{avgPostsPerWeek} <span className="text-lg">/ week</span></div>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="p-6 flex flex-col items-center text-center">
                        <div className="p-3 bg-green-500/10 rounded-full mb-3">
                            <Award className="w-6 h-6 text-green-400" />
                        </div>
                        <h3 className="text-sm font-medium text-slate-400">Consistency Status</h3>
                        <div className="text-2xl font-bold text-green-400 mt-1">Excellent</div>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>30-Day Activity Heatmap</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex flex-wrap gap-2">
                        {heatmapData.map((day, i) => (
                            <div
                                key={i}
                                className={`w-10 h-10 sm:w-12 sm:h-12 rounded-md border ${getHeatmapColor(day.level)} flex items-center justify-center relative group transition-all hover:scale-105 cursor-pointer`}
                            >
                                {/* Tooltip on hover */}
                                <div className="absolute bottom-full mb-2 hidden group-hover:block w-max bg-slate-800 text-xs text-white px-2 py-1 rounded shadow-lg z-10">
                                    {day.date.toLocaleDateString()}: {day.posts} posts
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="mt-6 flex items-center justify-end gap-2 text-sm text-slate-400">
                        <span>Less</span>
                        <div className="flex gap-1">
                            <div className={`w-4 h-4 rounded-sm border ${getHeatmapColor(0)}`}></div>
                            <div className={`w-4 h-4 rounded-sm border ${getHeatmapColor(1)}`}></div>
                            <div className={`w-4 h-4 rounded-sm border ${getHeatmapColor(2)}`}></div>
                            <div className={`w-4 h-4 rounded-sm border ${getHeatmapColor(3)}`}></div>
                        </div>
                        <span>More</span>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
