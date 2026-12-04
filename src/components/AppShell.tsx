import type { ReactNode } from "react";

// Full screen on a phone
function AppShell({children} : {children : ReactNode}) {
    return (
        <div className="flex min-h-screen justify-center">
            <div className="flex w-full max-w-md flex-col bg-page sm:my-6 sm:min-h-[calc(100vh-3rem)] sm:overflow-hidden sm:rounded-4xl sm:shadow-2xl sm:shadow-brand/20">
                {children}
            </div>
        </div>
    )
}

export default AppShell