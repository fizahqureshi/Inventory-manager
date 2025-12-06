import React, { useMemo } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Divider,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import { motion } from "framer-motion";
import {
  TrendingUp,
  Package,
  Layers,
  ShoppingCart,
  ArrowUpRight,
} from "lucide-react";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, Tooltip } from "recharts";
import { useSelector } from "react-redux";

export default function Dashboard() {
  const { products } = useSelector((state) => state.products);

  const totalProducts = products.length;
  const totalStock = products.reduce((sum, p) => sum + Number(p.stock || 0), 0);
  const totalValue = products.reduce(
    (sum, p) => sum + (p.sellPrice || 0) * (p.stock || 0),
    0
  );

  const categoryData = useMemo(() => {
    const map = {};
    products.forEach((p) => {
      map[p.category] = (map[p.category] || 0) + 1;
    });
    return Object.entries(map).map(([name, value]) => ({ name, value }));
  }, [products]);

  const COLORS = ["#6D28D9", "#4F46E5", "#EC4899", "#F59E0B", "#10B981"];

  const stockData = products.map((p) => ({
    name: p.name,
    stock: Number(p.stock),
  }));

  const recentActivity = [
    "Inventory synced successfully",
    "3 new products added",
    "Stock updated for 4 items",
    "Suppliers list refreshed",
    "Low-stock alert triggered",
  ];

  const StatCard = ({ icon: Icon, label, value }) => (
    <Card
      component={motion.div}
      whileHover={{ scale: 1.02 }}
      sx={{
        p: 2,
        borderRadius: 3,
        display: "flex",
        alignItems: "center",
        gap: 2,
      }}
    >
      <Box
        sx={{
          bgcolor: "#6D28D933",
          p: 1.5,
          borderRadius: 2,
          display: "flex",
        }}
      >
        <Icon size={26} />
      </Box>
      <Box>
        <Typography sx={{ fontSize: 14, opacity: 0.7 }}>{label}</Typography>
        <Typography variant="h5" fontWeight={700}>
          {value}
        </Typography>
      </Box>
      <ArrowUpRight size={20} color="#10B981" style={{ marginLeft: "auto" }} />
    </Card>
  );

  return (
    <Box
      component={motion.div}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      sx={{ mb: 4 }}
    >
      <Typography variant="h4" fontWeight={700} sx={{ mb: 3 }}>
        Analytics Dashboard
      </Typography>

      {/* TOP STATS */}
      <Grid container spacing={2}>
        <Grid item xs={12} md={4}>
          <StatCard icon={Package} label="Total Products" value={totalProducts} />
        </Grid>

        <Grid item xs={12} md={4}>
          <StatCard icon={Layers} label="Total Stock" value={totalStock} />
        </Grid>

        <Grid item xs={12} md={4}>
          <StatCard
            icon={TrendingUp}
            label="Stock Value"
            value={`Rs ${totalValue.toLocaleString()}`}
          />
        </Grid>
      </Grid>

      <Grid container spacing={3} sx={{ mt: 2 }}>
        {/* CATEGORY PIE CHART */}
        <Grid item xs={12} md={4}>
          <Card sx={{ p: 2, borderRadius: 3 }}>
            <Typography fontWeight={600} sx={{ mb: 2 }}>
              Category Distribution
            </Typography>

            <PieChart width={280} height={260}>
              <Pie
                data={categoryData}
                cx={130}
                cy={120}
                outerRadius={90}
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
            </PieChart>
          </Card>
        </Grid>

        {/* STOCK BAR CHART */}
        <Grid item xs={12} md={8}>
          <Card sx={{ p: 2, borderRadius: 3 }}>
            <Typography fontWeight={600} sx={{ mb: 2 }}>
              Stock Levels
            </Typography>

            <BarChart width={500} height={260} data={stockData}>
              <XAxis dataKey="name" />
              <Tooltip />
              <Bar dataKey="stock" fill="#6D28D9" radius={[6, 6, 0, 0]} />
            </BarChart>
          </Card>
        </Grid>
      </Grid>

      {/* RECENT ACTIVITY */}
      <Card sx={{ p: 2, mt: 3, borderRadius: 3 }}>
        <Typography fontWeight={600} sx={{ mb: 1 }}>
          Recent Activity
        </Typography>
        <Divider sx={{ mb: 1 }} />

        <List dense>
          {recentActivity.map((a, i) => (
            <ListItem
              key={i}
              component={motion.div}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <ShoppingCart size={18} style={{ marginRight: 10 }} />
              <ListItemText primary={a} />
            </ListItem>
          ))}
        </List>
      </Card>
    </Box>
  );
}
