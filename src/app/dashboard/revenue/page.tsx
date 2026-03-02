"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { DollarSign, TrendingUp, Youtube, Instagram as InstagramIcon } from "lucide-react";

export default function RevenuePage() {
    const [cpm, setCpm] = useState<number>(5.50);
    const totalViews = 1250000; // Mock 1.25M views this month

    // Formula: (Views * CPM) / 1000
    const projectedRevenue = (totalViews * cpm) / 1000;

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">Revenue Calculator</h1>
                <p className="text-slate-400 mt-1">Estimate your potential earnings based on your views and CPM.</p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                <Card className="bg-slate-900/50 border-purple-500/20 shadow-[0_0_15px_rgba(168,85,247,0.1)]">
                    <CardHeader>
                        <CardTitle>Calculator Settings</CardTitle>
                        <CardDescription className="text-slate-400">Adjust your estimated CPM to see projected revenue.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-300">Average CPM ($)</label>
                            <div className="relative">
                                <DollarSign className="absolute left-3 top-2h-4 w-4 text-slate-500 top-1/2 -translate-y-1/2" />
                                <Input
                                    type="number"
                                    step="0.1"
                                    value={cpm}
                                    onChange={(e) => setCpm(parseFloat(e.target.value) || 0)}
                                    className="pl-9 bg-slate-950 border-slate-800 text-lg py-6"
                                />
                            </div>
                            <p className="text-xs text-slate-500 gap-1">
                                Cost Per Mille (1,000 views). Industry average is $3 - $7.
                            </p>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-300">Total Monthly Views</label>
                            <Input
                                type="text"
                                disabled
                                value="1,250,000"
                                className="bg-slate-950/50 border-slate-800 text-slate-400"
                            />
                        </div>
                    </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-purple-600/10 to-pink-600/10 border-purple-500/30 flex flex-col justify-center relative overflow-hidden">
                    <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />
                    <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-40 h-40 bg-pink-500/20 rounded-full blur-3xl pointer-events-none" />

                    <CardContent className="p-8 text-center relative z-10">
                        <h3 className="text-lg font-medium text-slate-300 mb-2">Projected Monthly Revenue</h3>
                        <div className="text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent flex justify-center items-baseline gap-1">
                            <span>$</span>
                            {projectedRevenue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </div>

                        <div className="mt-8 grid grid-cols-2 gap-4">
                            <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800/50">
                                <div className="text-sm text-slate-400 mb-1 flex justify-center items-center gap-2">
                                    <InstagramIcon className="w-4 h-4" /> Brand Deals
                                </div>
                                <div className="font-semibold text-slate-200">Est. ${(projectedRevenue * 0.7).toLocaleString(undefined, { maximumFractionDigits: 0 })}</div>
                            </div>
                            <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800/50">
                                <div className="text-sm text-slate-400 mb-1 flex justify-center items-center gap-2">
                                    <Youtube className="w-4 h-4" /> Ad Revenue
                                </div>
                                <div className="font-semibold text-slate-200">Est. ${(projectedRevenue * 0.3).toLocaleString(undefined, { maximumFractionDigits: 0 })}</div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
