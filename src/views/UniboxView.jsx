import React from "react";
import { Filter, Search, Send } from "lucide-react";
import StatusBadge from "./components/StatusBadge";
import { STATUS_META } from "../models/email";

const UniboxView = ({
  emails,
  filtered,
  query,
  setQuery,
  statusFilter,
  setStatusFilter,
  selected,
  draft,
  setDraft,
  openThread,
  approveAndSend,
}) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <div className="lg:col-span-1 rounded-2xl border bg-white shadow-sm overflow-hidden flex flex-col">
        <div className="flex items-center gap-2 p-3 border-b">
          <Search className="h-4 w-4 text-gray-500" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search influencer or subject..."
            className="w-full rounded-md border px-2 py-1 text-sm focus:outline-none"
          />
          <Filter className="h-4 w-4 text-gray-500" />
          <select
            className="rounded-md border px-2 py-1 text-sm"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">All</option>
            {Object.keys(STATUS_META).map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
        <div className="overflow-y-auto divide-y" style={{ maxHeight: "calc(100vh - 220px)" }}>
          {filtered.map((e) => (
            <button
              key={e.id}
              onClick={() => openThread(e)}
              className={`w-full text-left px-3 py-2 hover:bg-gray-50 ${selected?.id === e.id ? "bg-blue-50" : ""}`}
            >
              <div className="flex items-center justify-between">
                <div className="font-medium">{e.influencer}</div>
                <StatusBadge status={e.status} />
              </div>
              <div className="text-sm text-gray-600 truncate">{e.subject}</div>
              <div className="text-xs text-gray-500">Last: {e.lastContact}</div>
            </button>
          ))}
          {filtered.length === 0 && (
            <div className="p-4 text-sm text-gray-500">No results...</div>
          )}
        </div>
      </div>

      <div className="lg:col-span-2 rounded-2xl border bg-white shadow-sm overflow-hidden flex flex-col min-h-[300px]">
        {selected ? (
          <>
            <div className="flex items-center justify-between p-3 border-b">
              <div className="flex items-center gap-2">
                <div className="font-semibold">{selected.influencer}</div>
                <StatusBadge status={selected.status} />
              </div>
              <div className="text-sm text-gray-500">Thread ID: {selected.id}</div>
            </div>
            <div className="p-3 space-y-3 overflow-y-auto" style={{ maxHeight: "calc(100vh - 260px)" }}>
              <div className="text-sm">
                <div className="font-medium mb-1">Subject</div>
                <div className="rounded-md border bg-gray-50 px-3 py-2">{selected.subject}</div>
              </div>
              <div className="text-sm">
                <div className="font-medium mb-1">Draft Reply</div>
                <textarea
                  className="w-full rounded-md border px-3 py-2 text-sm min-h-[120px]"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                />
              </div>
            </div>
            <div className="p-3 border-t flex items-center justify-end gap-2">
              <button className="rounded-xl border px-3 py-2 text-sm">Save Draft</button>
              <button onClick={approveAndSend} className="rounded-xl bg-blue-600 text-white px-3 py-2 text-sm inline-flex items-center gap-2">
                <Send className="h-4 w-4" /> Approve & Send
              </button>
            </div>
          </>
        ) : (
          <div className="flex-1 grid place-items-center p-8 text-sm text-gray-500">
            Select a thread to preview & reply.
          </div>
        )}
      </div>
    </div>
  );
};

export default UniboxView;
