import { Card } from "@/components/ui/card";
import { WorkspaceProps } from "./page";
const PersonalSpaceData = [
    {
        id: '1',
        name: 'My Documents',
        description: 'All your personal documents in one place.',
    },
    {
        id: '2',
        name: 'My Photos',
        description: 'A collection of your personal photos.',
    },
    {
        id: '3',
        name: 'My Videos',
        description: 'Your personal video library.',
    },
    {
        id: '4',
        name: 'My Music',
        description: 'All your favorite music tracks.',
    },

]
interface PersonalSpacePageProps {
    onWorkspaceClick: (workspace: WorkspaceProps) => void;
}

export default function PersonalSpacePage({ onWorkspaceClick }: PersonalSpacePageProps) {
    return (
        <div className="p-4">
            <div className="flex justify-between items-center mb-4">
                <div><h1 className="text-2xl font-bold mb-4">Personal Space</h1></div>
                <div>
                    <button className="px-4 py-2 bg-gray-400 text-white rounded hover:bg-yellow-400">
                        + New
                    </button>
                </div>
            </div>
            <div className="grid grid-cols-4 md:grid-cols-4 gap-4">
                {PersonalSpaceData.map((space) => (
                    <Card key={space.id} onClick={() => onWorkspaceClick(space)} className="p-4 hover:scale-105 transition-transform cursor-pointer">
                        <h2 className="text-xl font-semibold">{space.name}</h2>
                        <p>{space.description}</p>
                    </Card>
                ))}
            </div>
        </div>
    );
}