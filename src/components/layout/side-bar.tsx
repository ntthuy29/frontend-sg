import { Card, CardContent, CardHeader } from "../ui/card";
import { useLocation } from "react-router-dom";


export function SideBar() {
    const data = useLocation();
    const userData = data.state?.user;
    return (
        <aside className="flex flex-col w-64 bg-gray-100 p-4 dark:bg-gray-800">
            <div>
                <Card className="text-xl font-bold text-center p-3 bg-yellow-50">Trello-Fake</Card>
                <CardHeader className="bg-gray-200 mt-7">Dashboard</CardHeader>
            </div>

            <div className="mt-auto">
                {
                    userData?.name && userData?.email && (
                        <CardContent className="p-4 border rounded">
                           <div className="flex items-center gap-3">
                             <div className="h-16 w-16 rounded-full overflow-hidden">
                                <img src="../../../public/images/avt.png" alt="User Avatar" />
                            </div>
                            <div>
                                <p className=""> {userData.name}</p>
                                <p>{userData.email}</p>

                            </div>
                           </div>
                        </CardContent>
                    )
                }
            </div>
        </aside>
    );
}
