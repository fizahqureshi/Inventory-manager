import React, { useState } from "react";
import {
  Box,
  IconButton,
  Paper,
  TextField,
  List,
  ListItem,
  ListItemText,
  Chip,
} from "@mui/material";
import { MessageSquare, X, Send } from "lucide-react";
import { motion } from "framer-motion";

const FAQ = [
  { q: "How to add a product?", a: "Go to Add Product -> fill fields -> click Save." },
  { q: "How to edit a product?", a: "Open Products → click Edit on the product." },
  { q: "How to delete a product?", a: "Open Products → click the red delete icon." },
  { q: "How to add stock?", a: "Go to Stock In → enter quantity → Save." },
  { q: "How to remove stock?", a: "Go to Stock Out → enter deduction → Save." },
  { q: "How to add a supplier?", a: "Go to Suppliers → fill form → Add supplier." },
  { q: "Where is data stored?", a: "Data is stored using Firebase Firestore or redux memory." },
  { q: "How to enable dark mode?", a: "Go to Settings → toggle Dark Mode." },
];

const SUGGESTIONS = [
  "How to add a product?",
  "How to edit a product?",
  "How to add stock?",
  "How to remove stock?",
];

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [history, setHistory] = useState([]);

  const ask = (customQ) => {
    const q = customQ || query.trim();
    if (!q) return;

    const found = FAQ.find((f) =>
      f.q.toLowerCase().includes(q.toLowerCase())
    );

    const answer = found
      ? found.a
      : "Sorry, I do not have information for that yet.";

    setHistory((prev) => [...prev, { q, a: answer }]);
    setQuery("");
  };

  return (
    <Box sx={{ position: "fixed", right: 20, bottom: 20, zIndex: 2000 }}>
      
      {open && (
        <Paper
          component={motion.div}
          initial={{ opacity: 0, scale: 0.8, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 120 }}
          sx={{
            width: 330,
            height: 420,
            p: 1.5,
            display: "flex",
            flexDirection: "column",
            borderRadius: 3,
            boxShadow: 6,
          }}
        >
    
          <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
            <strong>AI Assistant</strong>
            <IconButton size="small" onClick={() => setOpen(false)}>
              <X size={18} />
            </IconButton>
          </Box>

          <Box sx={{ mb: 1, display: "flex", flexWrap: "wrap", gap: 1 }}>
            {SUGGESTIONS.map((s, i) => (
              <Chip
                key={i}
                label={s}
                onClick={() => ask(s)}
                size="small"
                sx={{ cursor: "pointer" }}
              />
            ))}
          </Box>
          <Box sx={{ flex: 1, overflowY: "auto", mb: 1 }}>
            <List dense>
              {history.map((h, i) => (
                <ListItem
                  key={i}
                  component={motion.div}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                >
                  <ListItemText
                    primary={h.q}
                    secondary={h.a}
                  />
                </ListItem>
              ))}
            </List>
          </Box>

          <Box sx={{ display: "flex", gap: 1 }}>
            <TextField
              fullWidth
              size="small"
              placeholder="Ask a question..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && ask()}
            />

            <IconButton color="primary" onClick={() => ask()}>
              <Send size={18} />
            </IconButton>
          </Box>
        </Paper>
      )}


      {!open && (
        <IconButton
          onClick={() => setOpen(true)}
          sx={{
            bgcolor: "#6D28D9",
            color: "#fff",
            width: 56,
            height: 56,
            borderRadius: "50%",
            ":hover": { bgcolor: "#5b21c8" },
            boxShadow: 4,
          }}
        >
          <MessageSquare />
        </IconButton>
      )}
    </Box>
  );
}
