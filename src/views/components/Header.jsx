import React from "react";
import { Mail } from "lucide-react";
import { STATUS_META, dotColorFromTone } from "../../models/email";
const Header = ({ counts }) => {
  return (
    <div className="sticky top-0 z-10 flex items-center justify-between border-b bg-white/80 backdrop-blur px-4 py-3">
      <div className="flex items-center gap-2 text-xl font-semibold">
        <Mail className="h-5 w-5 text-blue-600" /> Allii
      </div>
      <div className="hidden md:flex items-center gap-2 text-xs">
        {Object.entries(STATUS_META).map(([k, v]) => (
          <div key={k} className="flex items-center gap-1 rounded-full border px-2 py-1">
            <span className={`h-2 w-2 rounded-full ${dotColorFromTone(v.tone)}`}></span>
            <span className="text-gray-600">{k}</span>
            <span className="font-medium">{counts[k] || 0}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
export default Header;
