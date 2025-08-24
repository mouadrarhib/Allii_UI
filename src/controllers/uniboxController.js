import { useMemo, useState } from "react";
import {
  filterEmails,
  computeCounts,
  approveAndSendPure,
  updateTrackerPure,
} from "../models/email";

export function useUniboxController(initial) {
  const [activeTab, setActiveTab] = useState("unibox");
  const [emails, setEmails] = useState(initial);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selected, setSelected] = useState(null);
  const [draft, setDraft] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const filtered = useMemo(
    () => filterEmails(emails, query, statusFilter),
    [emails, query, statusFilter]
  );
  const counts = useMemo(() => computeCounts(emails), [emails]);

  const openThread = (thr) => {
    setSelected(thr);
    setDraft(thr.draft || "");
  };

  const approveAndSend = () => {
    if (!selected) return;
    const next = approveAndSendPure(selected, emails, draft);
    setEmails(next);
    setSelected(null);
  };

  const updateTracker = (id, field, value) => {
    setEmails((prev) => updateTrackerPure(id, field, value, prev));
  };

  return {
    // state
    activeTab, setActiveTab,
    emails, setEmails,
    query, setQuery,
    statusFilter, setStatusFilter,
    selected, setSelected,
    draft, setDraft,
    sidebarOpen, setSidebarOpen,
    // derived
    filtered, counts,
    // actions
    openThread, approveAndSend, updateTracker,
  };
}
