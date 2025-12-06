import React from "react";
import { Box, IconButton, Avatar } from "@mui/material";
import { Bell, Menu as MenuIcon, Search } from "lucide-react";
import { useSelector } from "react-redux";

export default function Topbar({ toggleSidebar }) {
  const user = useSelector((s) => s.auth.user);

  return (
    <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
      <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
        <IconButton onClick={toggleSidebar}><MenuIcon /></IconButton>
        <Box sx={{ bgcolor: "#F3F4F6", px: 2, py: 0.8, borderRadius: 3, display: { xs: "none", md: "flex" }, alignItems: "center", gap: 1 }}>
          <Search size={14} color="#6B7280" />
          <input placeholder="Search..." style={{ border: "none", outline: "none", background: "transparent" }} />
        </Box>
      </Box>

      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        <IconButton><Bell /></IconButton>
        <Avatar sx={{ bgcolor: "#7C3AED" }}>{(user?.name || user?.email || "U")[0]}</Avatar>
      </Box>
    </Box>
  );
}
