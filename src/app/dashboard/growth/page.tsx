"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { AlertCircle, TrendingUp } from "lucide-react";

// Mock Data
const growthData = [
    { month: 'Jan', followers: 5000 },
    { month: 'Feb', followers: 5800 },
    { month: 'Mar', followers: 7200 },
    { month: 'Apr', followers: 8900 },
    { month: 'May', followers: 12000 },
    { month: 'Jun', followers: 15500 },
    { month: 'Jul', followers: 10800 }, // Drop example
    { month: 'Aug', followers: 16000 },
];

export default function GrowthPage() {
    const currentFollowers = growthData[growthData.length - 1].followers;
    const previousFollowers = growthData[growthData.length - 2].followers;

    // Example rule-based drop detection
    const isDropDetected = previousFollowers > currentFollowers;

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">Growth Analytics</h1>
                <p className="text-slate-400 mt-1">Track your follower acquisition and retention over time.</p>
            </div>

            {isDropDetected && (
                <div className="bg-orange-500/10 border border-orange-500/20 rounded-lg p-4 flex items-start gap-3">
                    <AlertCircle className="h-5 w-5 text-orange-400 shrink-0 mt-0.5" />
                    <div>
                        <h4 className="text-orange-400 font-medium">Growth Drop Detected</h4>
                        <p className="text-sm text-orange-400/80 mt-1">
                            Your follower count dropped compared to the previous period. Review your recent content strategy.
                        </p>
                    </div>
                </div>
            )}

            <div className="grid gap-4 md:grid-cols-3">
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-slate-400">Monthly Growth</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">+4,500</div>
                        <p className="text-xs text-green-400 flex items-center mt-1">
                            <TrendingUp className="h-3 w-3 mr-1" />
                            +12% vs last month
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-slate-400">Weekly Growth</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">+1,100</div>
                        <p className="text-xs text-green-400 flex items-center mt-1">
                            <TrendingUp className="h-3 w-3 mr-1" />
                            +5% vs last week
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-slate-400">Growth Acceleration</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">1.2x</div>
                        <p className="text-xs text-slate-400 mt-1">
                            Faster than previous average
                        </p>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Long-term Follower Trend</CardTitle>
                </CardHeader>
                <CardContent className="h-[400px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={growthData}>
                            <defs>
                                <linearGradient id="colorFollowers" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#ec4899" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="#ec4899" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                            <XAxis dataKey="month" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                            <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                            <Tooltip
                                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px' }}
                            />
                            <Area
                                type="monotone"
                                dataKey="followers"
                                stroke="#ec4899"
                                strokeWidth={3}
                                fillOpacity={1}
                                fill="url(#colorFollowers)"
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </CardContent>
            </Card>
        </div>
    );
}
