
import TeamSpacePage from "./team-space";
import PersonalSpacePage from "./personal-space";

export interface WorkspaceProps {
    id: string;
    name: string;
    description: string;
}

interface WorkspaceComponentProps {
    onWorkspaceClick: (workspace: WorkspaceProps) => void;
}
export default function Workspace({ onWorkspaceClick }: WorkspaceComponentProps) {
    return (
        <>
            <TeamSpacePage onWorkspaceClick={onWorkspaceClick} />
            <PersonalSpacePage onWorkspaceClick={onWorkspaceClick} />
        </>
    );
}