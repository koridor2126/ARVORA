import React from "react";
import { useApp } from "../../context/AppContext";
import { TUHomeView } from "../tu/TUHomeView";
import { TUStudentsView } from "../tu/TUStudentsView";
import { TUTeachersView } from "../tu/TUTeachersView";
import { TUAdministrationView } from "../tu/TUAdministrationView";

export const TUDashboard: React.FC = () => {
  const { activeTab, setActiveTab } = useApp();

  // Render appropriate view based on activeTab
  switch (activeTab) {
    case "siswa":
      return <TUStudentsView />;
    case "guru":
      return <TUTeachersView />;
    case "administrasi":
      return <TUAdministrationView />;
    case "beranda":
    default:
      return (
        <TUHomeView
          onNavigateTab={(tabId) => {
            setActiveTab(tabId);
          }}
        />
      );
  }
};
