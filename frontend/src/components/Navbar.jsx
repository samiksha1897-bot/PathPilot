function Navbar() {
    return (
        <nav className="w-full bg-white shadow-sm px-8 py-4 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-blue-700">
                PathPilot
            </h2>

            <div className="flex items-center gap-8 text-gray-600">
                <a href="/">Home</a>
                <a href="/explore">Explore Careers</a>
                <a href="/dashboard">Dashboard</a>
                <a href="/login">Login</a>
            </div>
        </nav>
    )
}

export default Navbar