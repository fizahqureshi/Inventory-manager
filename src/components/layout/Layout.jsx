import React, { useState } from "react";
import { Box, Drawer, useMediaQuery } from "@mui/material";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import { motion } from "framer-motion";
import { Outlet } from "react-router-dom";
import Chatbot from "../ui/Chatbot";

export default function Layout() {
  const isMobile = useMediaQuery("(max-width:900px)");
  const [open, setOpen] = useState(false);

  return (
    <Box sx={{ display: "flex", width: "100%", minHeight: "100vh", bgcolor: "#F5F6FA" }}>
      {!isMobile && (
        <Box component={motion.div} initial={{ x: -20 }} animate={{ x: 0 }} sx={{ width: 260, position: "fixed", left: 0, top: 0, height: "100vh" }}>
          <Sidebar />
        </Box>
      )}

      {isMobile && <Drawer open={open} onClose={() => setOpen(false)}><Sidebar onClose={() => setOpen(false)} /></Drawer>}

      <Box sx={{ flexGrow: 1, ml: isMobile ? 0 : "260px", display: "flex", flexDirection: "column" }}>
        <Box sx={{ height: 72, px: 2, display: "flex", alignItems: "center", bgcolor: "#fff", borderBottom: "1px solid #eee" }}>
          <Topbar toggleSidebar={() => setOpen(v => !v)} />
        </Box>

        <Box component={motion.div} initial={{ opacity: 0 }} animate={{ opacity: 1 }} sx={{ p: 3, overflowY: "auto", minHeight: "calc(100vh - 72px)" }}>
          <Outlet />
        </Box>
      </Box>

      <Chatbot />
    </Box>
  );
}
