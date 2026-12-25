export default function Sidebar(){
    return(
        <div className="w-64 bg-gray-800 text-white h-screen p-4">
            <h1 className="text-xl font-bold">TaskFlow</h1>
            <nav className="mt-4 flex flex-col space-y-2">
                <a href="/dashboard" className="hover:bg-gray-700 p-2 rounded">Dashboard</a>
                <a href="/Tasks" className="hover:bg-gray-700 p-2 rounded">Tasks</a>
                <a href="/Calendar" className="hover:bg-gray-700 p-2 rounded">Calendar</a>
                <a href="/Tags" className="hover:bg-gray-700 p-2 rounded">Tags</a>
                <a href="/Statistics" className="hover:bg-gray-700 p-2 rounded">Statistics</a>
                <a href="/Settings" className="hover:bg-gray-700 p-2 rounded">Settings</a>
            </nav>
        </div>
    );
}