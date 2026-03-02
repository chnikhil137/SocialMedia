"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

// Mock data
const postsData = [
    { id: 1, caption: "Sunset vibes 🌅", date: "Oct 24, 2026", views: 12500, reach: 9800, engagementRate: 12.4, saves: 450, shares: 120 },
    { id: 2, caption: "New product launch!", date: "Oct 22, 2026", views: 45000, reach: 38000, engagementRate: 18.2, saves: 1200, shares: 890 },
    { id: 3, caption: "Behind the scenes 🎬", date: "Oct 20, 2026", views: 8900, reach: 7100, engagementRate: 8.5, saves: 120, shares: 45 },
    { id: 4, caption: "Q&A Session", date: "Oct 18, 2026", views: 15600, reach: 12400, engagementRate: 10.1, saves: 340, shares: 88 },
    { id: 5, caption: "Weekend routine", date: "Oct 15, 2026", views: 22000, reach: 19500, engagementRate: 14.7, saves: 890, shares: 410 },
];

export default function ContentPage() {
    const [search, setSearch] = useState("");

    const filteredPosts = postsData.filter(post =>
        post.caption.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">Content Performance</h1>
                    <p className="text-slate-400 mt-1">Analyze your posts, reels, and stories.</p>
                </div>
                <div className="relative w-full sm:w-64">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-500" />
                    <Input
                        type="search"
                        placeholder="Search captions..."
                        className="pl-9 bg-slate-900/50 border-slate-800"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
            </div>

            <Card>
                <CardContent className="p-0">
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="text-xs text-slate-400 uppercase bg-slate-900/80 border-b border-slate-800">
                                <tr>
                                    <th className="px-6 py-4 font-medium">Post</th>
                                    <th className="px-6 py-4 font-medium">Date</th>
                                    <th className="px-6 py-4 font-medium text-right">Views</th>
                                    <th className="px-6 py-4 font-medium text-right">Reach</th>
                                    <th className="px-6 py-4 font-medium text-right">Eng. Rate</th>
                                    <th className="px-6 py-4 font-medium text-right">Saves</th>
                                    <th className="px-6 py-4 font-medium text-right">Shares</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-800">
                                {filteredPosts.map((post) => (
                                    <tr key={post.id} className="hover:bg-slate-800/30 transition-colors">
                                        <td className="px-6 py-4 font-medium text-slate-200">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded bg-slate-800 flex-shrink-0"></div>
                                                <span className="truncate max-w-[200px]">{post.caption}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-slate-400">{post.date}</td>
                                        <td className="px-6 py-4 text-right text-slate-300">{(post.views / 1000).toFixed(1)}k</td>
                                        <td className="px-6 py-4 text-right text-slate-300">{(post.reach / 1000).toFixed(1)}k</td>
                                        <td className="px-6 py-4 text-right">
                                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${post.engagementRate > 15 ? 'bg-green-500/10 text-green-400' :
                                                    post.engagementRate > 10 ? 'bg-blue-500/10 text-blue-400' :
                                                        'bg-orange-500/10 text-orange-400'
                                                }`}>
                                                {post.engagementRate}%
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right text-slate-300">{post.saves}</td>
                                        <td className="px-6 py-4 text-right text-slate-300">{post.shares}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
