import React, { useState, useEffect } from "react";
import Layout from "./components/Layout";
import Dashboard from "./components/Dashboard";
import MemberManager from "./components/MemberManager";
import OfferingManager from "./components/OfferingManager";
import TransactionManager from "./components/TransactionManager";
import ReportManager from "./components/ReportManager";
import Auth from "./components/Auth";

export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [token, setToken] = useState<string | null>(localStorage.getItem("church_token"));
  const [church, setChurch] = useState<any>(JSON.parse(localStorage.getItem("church_info") || "null"));

  const handleLogin = (newToken: string, newChurch: any) => {
    localStorage.setItem("church_token", newToken);
    localStorage.setItem("church_info", JSON.stringify(newChurch));
    setToken(newToken);
    setChurch(newChurch);
  };

  const handleLogout = () => {
    localStorage.removeItem("church_token");
    localStorage.removeItem("church_info");
    setToken(null);
    setChurch(null);
  };

  if (!token) {
    return <Auth onLogin={handleLogin} />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <Dashboard />;
      case "members":
        return <MemberManager />;
      case "offerings":
        return <OfferingManager />;
      case "transactions":
        return <TransactionManager />;
      case "reports":
        return <ReportManager church={church} />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab} church={church} onLogout={handleLogout}>
      {renderContent()}
    </Layout>
  );
}
