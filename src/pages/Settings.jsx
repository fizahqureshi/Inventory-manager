import { useEffect, useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Switch,
  Divider,
  IconButton,
} from "@mui/material";
import { motion } from "framer-motion";
import { Bell, Sun, ShieldCheck, RotateCcw } from "lucide-react";

export default function Settings() {
  const [settings, setSettings] = useState({
    notifications: true,
    darkMode: false,
    securityAlerts: true,
  });

  useEffect(() => {
    const saved = localStorage.getItem("app_settings");
    if (saved) setSettings(JSON.parse(saved));
  }, []);

  const toggle = (key) => {
    const newSettings = { ...settings, [key]: !settings[key] };
    setSettings(newSettings);
    localStorage.setItem("app_settings", JSON.stringify(newSettings));
  };

  const resetAll = () => {
    const defaults = {
      notifications: true,
      darkMode: false,
      securityAlerts: true,
    };
    setSettings(defaults);
    localStorage.setItem("app_settings", JSON.stringify(defaults));
  };

  return (
    <Box
      component={motion.div}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 3 }}>
        <Typography variant="h4" fontWeight={600}>
          Settings
        </Typography>

        <IconButton onClick={resetAll}>
          <RotateCcw size={22} />
        </IconButton>
      </Box>

      <Card sx={{ borderRadius: 3, p: 1 }}>
        <CardContent>

          <Box
            component={motion.div}
            whileHover={{ scale: 1.01 }}
            sx={{ display: "flex", alignItems: "center", mb: 2 }}
          >
            <Bell size={22} />
            <Typography sx={{ flexGrow: 1, ml: 2 }}>Notifications</Typography>
            <Switch
              checked={settings.notifications}
              onChange={() => toggle("notifications")}
            />
          </Box>

          <Divider sx={{ my: 1 }} />

          <Box
            component={motion.div}
            whileHover={{ scale: 1.01 }}
            sx={{ display: "flex", alignItems: "center", mb: 2 }}
          >
            <Sun size={22} />
            <Typography sx={{ flexGrow: 1, ml: 2 }}>Light Mode</Typography>
            <Switch
              checked={settings.darkMode}
              onChange={() => toggle("darkMode")}
            />
          </Box>

          <Divider sx={{ my: 1 }} />

          <Box
            component={motion.div}
            whileHover={{ scale: 1.01 }}
            sx={{ display: "flex", alignItems: "center", mb: 2 }}
          >
            <ShieldCheck size={22} />
            <Typography sx={{ flexGrow: 1, ml: 2 }}>
              Security Alerts
            </Typography>
            <Switch
              checked={settings.securityAlerts}
              onChange={() => toggle("securityAlerts")}
            />
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}
