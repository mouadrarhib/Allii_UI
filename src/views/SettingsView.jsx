import React from "react";
const SettingsView = () => {
  return (
    <div className="rounded-2xl border bg-white shadow-sm overflow-hidden">
      <div className="p-4 space-y-4">
        <div className="font-semibold">Settings</div>
        <div className="text-sm text-gray-600">(Placeholder) Configure integrations, templates, and automations here.</div>
        <div className="flex items-center gap-2">
          <input id="notif" type="checkbox" className="h-4 w-4" defaultChecked />
          <label htmlFor="notif" className="text-sm">Enable notifications</label>
        </div>
      </div>
    </div>
  );
};
export default SettingsView;
