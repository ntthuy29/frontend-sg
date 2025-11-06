import { Card } from "@/components/ui/card";
import { WorkspaceProps } from "./page";

const dataSpace = [
    {
        id: 1,
        name: "Project Alpha",
        description: "A project focused on developing innovative solutions.",
    },
    {
        id: 2,
        name: "Marketing Team",
        description: "Team responsible for marketing strategies and campaigns.",
    }
]

interface TeamSpacePageProps {
    onWorkspaceClick: (workspace: WorkspaceProps) => void;
}

export default function TeamSpacePage({ onWorkspaceClick }: TeamSpacePageProps) {
    return (
        <div className="p-4">
            <div className="flex justify-between items-center mb-4">
                <div><h1 className="text-2xl font-bold mb-4">Team Space</h1></div>
                <div>
                    <button className="px-4 py-2 bg-gray-400 text-white rounded hover:bg-yellow-400">
                        + New
                    </button>
                </div>
            </div>
            <div className="grid grid-cols-4 md:grid-cols-4 gap-4">
                {dataSpace.map((space) => (
                    <Card key={space.id} onClick={() => onWorkspaceClick(space)} className="p-4 hover:scale-105 transition-transform cursor-pointer">
                        <h2 className="text-xl font-semibold mb-2">{space.name}</h2>
                        <p className="text-gray-600">{space.description}</p>
                    </Card>
                ))}
            </div>



        </div>

    );
}