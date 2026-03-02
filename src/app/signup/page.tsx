import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"

export default function SignupPage() {
    return (
        <div className="flex min-h-screen items-center justify-center bg-slate-950 p-4 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-pink-600/20 blur-[120px] rounded-full pointer-events-none" />

            <Card className="w-full max-w-md relative z-10 border-slate-800 bg-slate-900/50 backdrop-blur-xl">
                <CardHeader className="space-y-2 text-center pb-6">
                    <CardTitle className="text-3xl font-bold tracking-tight bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
                        Create an account
                    </CardTitle>
                    <p className="text-sm text-slate-400">
                        Enter your information to get started with CreatorScope
                    </p>
                </CardHeader>
                <CardContent>
                    <form className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium leading-none text-slate-300">
                                Name
                            </label>
                            <Input
                                id="name"
                                type="text"
                                placeholder="John Doe"
                                required
                                className="bg-slate-950/50 border-slate-800 focus-visible:ring-purple-500"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium leading-none text-slate-300">
                                Email
                            </label>
                            <Input
                                id="email"
                                type="email"
                                placeholder="name@example.com"
                                required
                                className="bg-slate-950/50 border-slate-800 focus-visible:ring-purple-500"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium leading-none text-slate-300">
                                Password
                            </label>
                            <Input
                                id="password"
                                type="password"
                                required
                                className="bg-slate-950/50 border-slate-800 focus-visible:ring-purple-500"
                            />
                        </div>
                        <Button className="w-full bg-pink-600 hover:bg-pink-700 text-white shadow-lg shadow-pink-900/20 mt-2 h-11">
                            Sign Up
                        </Button>
                    </form>
                    <div className="mt-6 text-center text-sm text-slate-400">
                        Already have an account?{" "}
                        <Link href="/login" className="font-semibold text-pink-400 hover:text-pink-300 transition-colors">
                            Sign in
                        </Link>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
