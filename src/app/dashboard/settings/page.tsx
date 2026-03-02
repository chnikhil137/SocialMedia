"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Instagram, LogOut } from "lucide-react";

export default function SettingsPage() {
    return (
        <div className="space-y-6 max-w-4xl">
            <div>
                <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">Settings</h1>
                <p className="text-slate-400 mt-1">Manage your account and connected profiles.</p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Profile Details</CardTitle>
                    <CardDescription className="text-slate-400">Update your account information.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300">Name</label>
                        <Input defaultValue="Admin User" className="max-w-md bg-slate-900/50" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300">Email Address</label>
                        <Input defaultValue="admin@creatorscope.com" className="max-w-md bg-slate-900/50" disabled />
                    </div>
                    <Button className="bg-purple-600 hover:bg-purple-700 text-white">Save Changes</Button>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Connected Accounts</CardTitle>
                    <CardDescription className="text-slate-400">Manage your connected social media profiles.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center justify-between p-4 border border-slate-800 rounded-lg bg-slate-900/30">
                        <div className="flex items-center gap-4">
                            <div className="p-2 bg-pink-500/10 rounded-full">
                                <Instagram className="w-6 h-6 text-pink-500" />
                            </div>
                            <div>
                                <p className="font-medium text-slate-200">Instagram</p>
                                <p className="text-sm text-slate-400">@creator_account</p>
                            </div>
                        </div>
                        <Button variant="outline" className="text-slate-300">Reconnect</Button>
                    </div>

                    <div className="pt-4">
                        <Button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white shadow-md shadow-purple-500/20">
                            <Instagram className="w-4 h-4 mr-2" />
                            Connect Another Account
                        </Button>
                    </div>
                </CardContent>
            </Card>

            <div className="pt-6 border-t border-slate-800">
                <Button variant="destructive" className="flex items-center">
                    <LogOut className="w-4 h-4 mr-2" />
                    Sign Out
                </Button>
            </div>
        </div>
    );
}
