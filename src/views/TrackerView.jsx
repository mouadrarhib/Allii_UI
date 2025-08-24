import React from "react";
import StatusBadge from "./components/StatusBadge";

const TrackerView = ({ emails, updateTracker }) => {
  return (
    <div className="rounded-2xl border bg-white shadow-sm overflow-hidden">
      <div className="p-3 border-b font-semibold">Shipping & Product Tracker</div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left px-3 py-2 border-b">Influencer</th>
              <th className="text-left px-3 py-2 border-b">Status</th>
              <th className="text-left px-3 py-2 border-b">Product</th>
              <th className="text-left px-3 py-2 border-b">Shipping Details</th>
            </tr>
          </thead>
          <tbody>
            {emails.map((e) => (
              <tr key={e.id} className="odd:bg-white even:bg-gray-50">
                <td className="px-3 py-2 font-medium">{e.influencer}</td>
                <td className="px-3 py-2"><StatusBadge status={e.status} /></td>
                <td className="px-3 py-2">
                  <input
                    className="w-full rounded-md border px-2 py-1"
                    value={e.productChoice}
                    onChange={(ev) => updateTracker(e.id, "productChoice", ev.target.value)}
                    placeholder="e.g. Starter Kit"
                  />
                </td>
                <td className="px-3 py-2">
                  <input
                    className="w-full rounded-md border px-2 py-1"
                    value={e.shippingDetails}
                    onChange={(ev) => updateTracker(e.id, "shippingDetails", ev.target.value)}
                    placeholder="Name, address, phone"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TrackerView;
