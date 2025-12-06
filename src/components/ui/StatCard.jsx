import React from "react";
import { Box, Typography } from "@mui/material";

export default function StatCard({ title, value, Icon, accent = "#6D28D9" }) {
  return (
    <Box sx={{ background: "#fff", borderRadius: 2, p: 2.5, boxShadow: "0 6px 20px rgba(16,24,40,0.06)" }}>
      <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
        <Box sx={{ width: 56, height: 56, borderRadius: 2, display: "grid", placeItems: "center", background: accent, color: "#fff" }}>
          {Icon && <Icon size={22} />}
        </Box>
        <Box>
          <Typography sx={{ fontSize: 12, color: "text.secondary", fontWeight: 700 }}>{title}</Typography>
          <Typography sx={{ fontSize: 20, fontWeight: 800 }}>{value}</Typography>
        </Box>
      </Box>
    </Box>
  );
}
