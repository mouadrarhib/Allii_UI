import React from "react";
import { motion } from "framer-motion";
import { Inbox, Users, ChartBar, Settings, ChevronLeft, ChevronRight, Mail } from "lucide-react";
import { useUniboxController } from "../controllers/uniboxController";
import { initialEmails } from "../models/email";
import SidebarBtn from "./components/SidebarBtn";
import Header from "./components/Header";
import UniboxView from "./UniboxView";
import TrackerView from "./TrackerView";
import MetricsView from "./MetricsView";
import SettingsView from "./SettingsView";
import DevTests from "../tests/devTests";

export default function App() {
  const c = useUniboxController(initialEmails);
  const {
    activeTab, setActiveTab,
    emails, query, setQuery, statusFilter, setStatusFilter,
    selected, draft, setDraft, openThread, approveAndSend,
    updateTracker, counts, sidebarOpen, setSidebarOpen, filtered
  } = c;

  return (
    <div className="flex h-screen w-full bg-gray-50 text-gray-900 overflow-hidden">
      {/* Sidebar */}
      <motion.aside
        initial={{ x: -20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.3 }}
        className={`hidden md:flex ${sidebarOpen ? "w-64" : "w-20"} flex-col border-r bg-white p-3 gap-3 shadow-sm overflow-y-auto`}
      >
        <div className="flex items-center gap-2 px-2 py-1.5">
          <Mail className="h-5 w-5 text-blue-600" />
          {sidebarOpen && <div className="font-semibold">Allii Unibox</div>}
        </div>
        <nav className="flex flex-col gap-1 mt-2">
          <SidebarBtn icon={<Inbox />} label="Unibox" active={activeTab === "unibox"} onClick={() => setActiveTab("unibox")} expanded={sidebarOpen} />
          <SidebarBtn icon={<Users />} label="Tracker" active={activeTab === "tracker"} onClick={() => setActiveTab("tracker")} expanded={sidebarOpen} />
          <SidebarBtn icon={<ChartBar />} label="Metrics" active={activeTab === "metrics"} onClick={() => setActiveTab("metrics")} expanded={sidebarOpen} />
          <SidebarBtn icon={<Settings />} label="Settings" active={activeTab === "settings"} onClick={() => setActiveTab("settings")} expanded={sidebarOpen} />
        </nav>
        <button onClick={() => setSidebarOpen((s) => !s)} className="mt-auto inline-flex items-center justify-center rounded-xl border bg-white px-2.5 py-2 text-sm hover:bg-gray-50">
          {sidebarOpen ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
        </button>
      </motion.aside>

      {/* Main */}
      <div className="flex-1 overflow-y-auto">
        <Header counts={counts} />
        <div className="p-4 md:p-6 overflow-y-auto h-[calc(100vh-60px)]">
          {activeTab === "unibox" && (
            <UniboxView
              emails={emails}
              filtered={filtered}
              query={query}
              setQuery={setQuery}
              statusFilter={statusFilter}
              setStatusFilter={setStatusFilter}
              selected={selected}
              draft={draft}
              setDraft={setDraft}
              openThread={openThread}
              approveAndSend={approveAndSend}
            />
          )}
          {activeTab === "tracker" && (
            <TrackerView emails={emails} updateTracker={updateTracker} />
          )}
          {activeTab === "metrics" && (
            <MetricsView emails={emails} counts={counts} />
          )}
          {activeTab === "settings" && <SettingsView />}
        </div>
      </div>

      {/* Console smoke tests */}
      <DevTests />
    </div>
  );
}
