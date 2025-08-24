import { useEffect } from "react";
import {
  initialEmails,
  filterEmails,
  approveAndSendPure,
  updateTrackerPure,
  computeCounts,
} from "../models/email";

export default function DevTests() {
  useEffect(() => {
    const tests = [];
    const log = (name, pass, details = "") => tests.push({ name, pass, details });

    try {
      const r1 = filterEmails(initialEmails, "@nora", "all");
      log("filter by query (case-insensitive)", r1.length === 1 && r1[0].id === "THR-10098");
    } catch (e) { log("filter by query (case-insensitive)", false, e.message); }

    try {
      const r2 = filterEmails(initialEmails, "", "Interested");
      const ok = r2.every((e) => e.status === "Interested");
      log("filter by status only", ok && r2.length === 1);
    } catch (e) { log("filter by status only", false, e.message); }

    try {
      const selected = initialEmails.find((e) => e.status === "Flagged");
      const next = approveAndSendPure(selected, initialEmails, "new draft");
      const updated = next.find((e) => e.id === selected.id);
      log("approveAndSend transitions Flagged -> Interested", updated.status === "Interested");
      log("approveAndSend stores draft", updated.draft === "new draft");
    } catch (e) { log("approveAndSend", false, e.message); }

    try {
      const id = initialEmails[0].id;
      const nv = "123 Test St";
      const next = updateTrackerPure(id, "shippingDetails", nv, initialEmails);
      const updated = next.find((e) => e.id === id);
      log("updateTracker updates shippingDetails", updated.shippingDetails === nv);
    } catch (e) { log("updateTracker", false, e.message); }

    try {
      const c = computeCounts(initialEmails);
      const keysOk = ["Opted-in", "Negotiating", "Flagged", "Declined", "Interested"].every((k) => k in c);
      log("computeCounts has all statuses", keysOk);
      log("computeCounts totals match", Object.values(c).reduce((a,b)=>a+b,0) === initialEmails.length);
    } catch (e) { log("computeCounts", false, e.message); }

    // extra cases
    try {
      const none = filterEmails(initialEmails, "zzzzz", "all");
      log("filter returns empty when no match", none.length === 0);
    } catch (e) { log("filter empty case", false, e.message); }

    // eslint-disable-next-line no-console
    console.log("[Allii MVC DevTests]", { passed: tests.filter(t=>t.pass).length, total: tests.length, details: tests });
  }, []);
  return null;
}
