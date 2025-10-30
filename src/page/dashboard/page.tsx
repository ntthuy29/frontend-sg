import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function DashboardPage() {
    const data = useLocation();
    const navigator = useNavigate();

    const [user, setUser] = useState({
        name: "",
        email: "",
    });
    
    const handleGetMe = () => {

        const userData = data.state?.user;
        console.log('Location State:', data.state.user);

        if (!userData) {

            return navigator('/login');
        }


        setUser(userData);


        console.log('Current User:', userData);
    };

    return (
        <div className="p-6 md:p-10">
            <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
            <p>Welcome to your dashboard! Here you can find an overview of your activities.</p>


            <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700" onClick={handleGetMe}>
                GET ME
            </button>

            <div>

                {user.name && (
                    <div>
                        <p>Tên: {user.name}</p>
                        <p>Mail: {user.email}</p>
                    </div>
                )}
            </div>
        </div>
    );
}