import React from "react";
import { Inbox, Check, Edit2, Flag, XCircle } from "lucide-react";
import StatCard from "./components/StatCard";

const MetricsView = ({ emails, counts }) => {
  const total = emails.length;
  const optedIn = counts["Opted-in"] || 0;
  const negotiating = counts["Negotiating"] || 0;
  const declined = counts["Declined"] || 0;
  const flagged = counts["Flagged"] || 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
      <StatCard icon={<Inbox className="h-5 w-5" />} label="Total Threads" value={total} />
      <StatCard icon={<Check className="h-5 w-5" />} label="Opted-in" value={optedIn} />
      <StatCard icon={<Edit2 className="h-5 w-5" />} label="Negotiating" value={negotiating} />
      <StatCard icon={<Flag className="h-5 w-5" />} label="Flagged" value={flagged} />
      <StatCard icon={<XCircle className="h-5 w-5" />} label="Declined" value={declined} />
    </div>
  );
};

export default MetricsView;
