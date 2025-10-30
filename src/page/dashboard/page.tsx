import {getCurrentUser} from "@/api/user";
export default function DashboardPage() {
    
    const handleGetMe  = () =>{
        const user = getCurrentUser();
        console.log('Current User:', user);
        

    }
    return (
        <div className="p-6 md:p-10">
            <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
            <p>Welcome to your dashboard! Here you can find an overview of your activities.</p>
            <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700" onClick={handleGetMe}>
                GET ME
            </button>
            {/* Additional dashboard components can be added here */}
        </div>
    )
}