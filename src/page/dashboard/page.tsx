import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { DashboardLayout } from "../../dashboard-layout";
import Workspace, { WorkspaceProps } from "./workspace/page";
import TodoPage from "./Todo-list/todo-list";

export default function DashboardPage() {
    const data = useLocation();
    const navigator = useNavigate();

    const [user, setUser] = useState({
        name: "",
        email: "",
    });
    const [selectedWorkspace, setSelectedWorkspace] = useState<WorkspaceProps | null>(null);

    const handleWorkspaceClick = (workspace: WorkspaceProps) => {
        setSelectedWorkspace(workspace);
    };

    useEffect(() => {
        const userData = data.state?.user;
        if (userData) {
            setUser(userData);
        }
    }, [data.state, navigator]);

    const handleAuthAction = () => {
        navigator("/login");
    };

    return (
        <DashboardLayout>
            <div className="p-6 md:p-10">
                <div className="flex flex-row gap-6 mb-6 justify-between">
                    <div>  <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
                        <p>
                            Welcome to your dashboard! Here you can find an overview of your
                            activities.
                        </p></div>
                    <div>
                        <button
                            className="mt-4 px-4 py-2 bg-gray-800 text-white rounded hover:bg-yellow-400"
                            onClick={handleAuthAction}
                        >
                            {user.name ? "Đăng xuất" : "Đăng nhập"}
                        </button>
                    </div>
                </div>
                <div>
                    {selectedWorkspace ? (
                        <TodoPage nameBoard={selectedWorkspace.name} todoList={[]} />
                    ) : (
                        <Workspace onWorkspaceClick={handleWorkspaceClick} />
                    )}
                </div>
            </div>

        </DashboardLayout>
    );
}