import React from "react";
import Badge from "./Badge";
import { STATUS_META } from "../../models/email";
import { Inbox, CheckCircle2, Edit2, XCircle, Loader2, Flag } from "lucide-react";

const ICONS = { Inbox, CheckCircle2, Edit2, XCircle, Loader2, Flag };

const StatusBadge = ({ status }) => {
  const meta = STATUS_META[status] || { tone: "gray", iconKey: null };
  const Icon = meta.iconKey && ICONS[meta.iconKey] ? ICONS[meta.iconKey] : null;
  return (
    <Badge tone={meta.tone}>
      <span className="inline-flex items-center gap-1">
        {Icon ? <Icon className="h-3.5 w-3.5" /> : null}
        {status}
      </span>
    </Badge>
  );
};
export default StatusBadge;
