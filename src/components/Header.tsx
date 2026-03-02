export function Header() {
    return (
        <header className="flex h-16 shrink-0 items-center gap-x-4 border-b border-slate-800 bg-slate-900/50 px-4 shadow-sm sm:gap-x-6 sm:px-6 lg:px-8 backdrop-blur-sm">
            <div className="flex flex-1 gap-x-4 self-stretch lg:gap-x-6">
                <div className="flex flex-1"></div>
                <div className="flex items-center gap-x-4 lg:gap-x-6">
                    <div className="flex items-center gap-x-4">
                        <span className="text-sm font-semibold leading-6 text-slate-200" aria-hidden="true">
                            Admin
                        </span>
                        <div className="h-8 w-8 rounded-full bg-gradient-to-r from-purple-500 to-pink-500" />
                    </div>
                </div>
            </div>
        </header>
    );
}
