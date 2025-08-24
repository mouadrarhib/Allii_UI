// Model layer: pure data and functions (no JSX here)
export const STATUS_META = {
  Interested: { tone: "blue", iconKey: "Inbox" },
  "Opted-in": { tone: "green", iconKey: "CheckCircle2" },
  Negotiating: { tone: "purple", iconKey: "Edit2" },
  Declined: { tone: "red", iconKey: "XCircle" },
  Ghosted: { tone: "gray", iconKey: "Loader2" },
  Flagged: { tone: "yellow", iconKey: "Flag" },
};

export const initialEmails = [
  {
    id: "THR-10231",
    influencer: "@sarah.makeup",
    subject: "Happy to join – need XS top",
    status: "Opted-in",
    lastContact: "2025-08-20",
    draft: "Thanks for confirming, Sarah! Please share your shipping address and size to proceed.",
    shippingDetails: "",
    productChoice: "HydraGlow Set",
  },
  {
    id: "THR-10218",
    influencer: "@fitwithleo",
    subject: "Rate for TikTok + IG Reel",
    status: "Negotiating",
    lastContact: "2025-08-21",
    draft: "Thanks Leo! For this campaign we only offer gifting (no paid collab). We can send 1 product. Interested?",
    shippingDetails: "",
    productChoice: "PowerBurn+",
  },
  {
    id: "THR-10177",
    influencer: "@mina.skin",
    subject: "What’s your press kit?",
    status: "Flagged",
    lastContact: "2025-08-19",
    draft: "Hi Mina! Sharing our brief here…",
    shippingDetails: "",
    productChoice: "",
  },
  {
    id: "THR-10152",
    influencer: "@max.run",
    subject: "Not a fit right now",
    status: "Declined",
    lastContact: "2025-08-17",
    draft: "Thanks Max, noted. We'll stay in touch for future drops!",
    shippingDetails: "",
    productChoice: "",
  },
  {
    id: "THR-10098",
    influencer: "@nora.style",
    subject: "Interested – size S, EU shipping",
    status: "Interested",
    lastContact: "2025-08-22",
    draft: "Amazing! Please confirm shipping address & phone.",
    shippingDetails: "",
    productChoice: "Summer Essentials",
  },
];

// Pure helpers (Model/domain functions)
export const filterEmails = (emails, query, statusFilter) => {
  return emails.filter((e) => {
    const matchQ = `${e.influencer} ${e.subject}`
      .toLowerCase()
      .includes((query || "").toLowerCase());
    const matchS = statusFilter === "all" ? true : e.status === statusFilter;
    return matchQ && matchS;
  });
};

export const computeCounts = (emails) => {
  return emails.reduce((acc, e) => {
    acc[e.status] = (acc[e.status] || 0) + 1;
    return acc;
  }, {});
};

export const approveAndSendPure = (selected, emails, draft) => {
  if (!selected) return emails;
  const newStatus = selected.status === "Flagged" ? "Interested" : selected.status;
  return emails.map((e) =>
    e.id === selected.id ? { ...e, status: newStatus, draft } : e
  );
};

export const updateTrackerPure = (id, field, value, emails) => {
  return emails.map((e) => (e.id === id ? { ...e, [field]: value } : e));
};

export const dotColorFromTone = (tone) => {
  switch (tone) {
    case "blue": return "bg-blue-500";
    case "green": return "bg-green-500";
    case "red": return "bg-red-500";
    case "yellow": return "bg-yellow-500";
    case "purple": return "bg-purple-500";
    default: return "bg-gray-400";
  }
};
