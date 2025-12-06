import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Box, Typography, Collapse } from "@mui/material";
import { LayoutDashboard, Package, Plus, Minus, Layers, Boxes, Factory, LogOut, ChevronDown, ChevronUp, ShoppingCart, ClipboardList } from "lucide-react";
import { useDispatch } from "react-redux";
import { clearUser } from "../../features/auth/authSlice";

export default function Sidebar({ onClose }) {
  const location = useLocation();
  const dispatch = useDispatch();
  const [openProducts, setOpenProducts] = useState(false);
  const [openStock, setOpenStock] = useState(false);

  const item = (to, label, Icon) => {
    const active = location.pathname === to;
    return (
      <Link key={to} to={to} style={{ textDecoration: "none" }} onClick={()=>onClose&&onClose()}>
        <Box sx={{ display: "flex", gap: 2, alignItems: "center", px: 2, py: 1.1, borderRadius: 1, bgcolor: active ? "#7C3AED" : "transparent", color: active ? "#fff" : "#E6E6F0" }}>
          <Icon size={18} />
          <Typography sx={{ fontSize: 14 }}>{label}</Typography>
        </Box>
      </Link>
    );
  };

  return (
    <Box sx={{ width: 260, bgcolor: "#1B1138", color: "#fff", height: "100vh", p: 2 }}>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 3 }}>
        <Boxes size={26} color="#A78BFA" />
        <Typography sx={{ fontWeight: 800 }}>Invento Management</Typography>
      </Box>

      {item("/app/dashboard", "Dashboard", LayoutDashboard)}

      <Box>
        <Box onClick={()=>setOpenProducts(v=>!v)} sx={{ display:"flex", justifyContent:"space-between", alignItems:"center", px:2, py:1, cursor:"pointer" }}>
          <Box sx={{ display:"flex", gap:2, alignItems:"center" }}><Package size={18} /><Typography>Products</Typography></Box>
          {openProducts ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </Box>
        <Collapse in={openProducts}>
          <Box sx={{ pl:3 }}>
            {item("/app/products","All Products",ClipboardList)}
            {item("/app/add-product","Add Product",Plus)}
            {item("/app/categories","Categories",Layers)}
          </Box>
        </Collapse>
      </Box>

      <Box sx={{ mt:2 }}>
        <Box onClick={()=>setOpenStock(v=>!v)} sx={{ display:"flex", justifyContent:"space-between", alignItems:"center", px:2, py:1, cursor:"pointer" }}>
          <Box sx={{ display:"flex", gap:2, alignItems:"center" }}><ShoppingCart size={18} /><Typography>Stock Control</Typography></Box>
          {openStock ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </Box>
        <Collapse in={openStock}>
          <Box sx={{ pl:3 }}>
            {item("/app/stock-in","Stock In",Plus)}
            {item("/app/stock-out","Stock Out",Minus)}
          </Box>
        </Collapse>
      </Box>

      {item("/app/suppliers","Suppliers",Factory)}
      {item("/app/settings","Settings",Layers)}

      <Box sx={{ mt: "auto", cursor: "pointer" }} onClick={() => dispatch(clearUser())}>
        <Box sx={{ display: "flex", gap: 2, alignItems: "center", px: 2, py: 1, color: "#F87171" }}>
          <LogOut size={18} />
          <Typography>Logout</Typography>
        </Box>
      </Box>
    </Box>
  );
}
