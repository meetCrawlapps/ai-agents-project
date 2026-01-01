import { Sidebar } from 'lucide-react';

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex h-screen w-full">
            <aside className="w-64 bg-gray-900 text-white p-4 hidden md:block">
                <div className="flex items-center gap-2 mb-8">
                    <Sidebar className="h-6 w-6" />
                    <span className="text-xl font-bold">Zenvor</span>
                </div>
                <nav className="space-y-2">
                    {/* Sidebar items placeholder */}
                    <div className="p-2 hover:bg-gray-800 rounded">Dashboard</div>
                    <div className="p-2 hover:bg-gray-800 rounded">Settings</div>
                </nav>
            </aside>
            <main className="flex-1 overflow-auto bg-gray-50 p-6">
                {children}
            </main>
        </div>
    );
}
