import React from "react";
import { SideBar } from "./components/layout/side-bar";

type DashboardLayoutProps = {
    children: React.ReactNode;
};

export function DashboardLayout({ children }: DashboardLayoutProps) {
    return (
        <div className="flex min-h-screen">
            <SideBar />
            <main className="flex-1">{children}</main>
        </div>
    );
}