import React from "react";
import { motion } from "framer-motion";
const StatCard = ({ icon, label, value }) => {
  return (
    <motion.div initial={{ y: 6, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="rounded-2xl border bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="text-sm text-gray-500">{label}</div>
        {icon}
      </div>
      <div className="mt-2 text-3xl font-semibold">{value}</div>
    </motion.div>
  );
};
export default StatCard;
