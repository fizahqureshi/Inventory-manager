import React, { useState } from "react";
import { Box, Card, TextField, Button } from "@mui/material";
import { useDispatch } from "react-redux";
import { addProduct } from "../features/products/productSlice";
import { useNavigate } from "react-router-dom";
import { db } from "../firebase/firebase";
import { collection, addDoc } from "firebase/firestore";

export default function AddProduct() {
  const [form, setForm] = useState({
    name: "",
    sku: "",
    category: "",
    sellPrice: 0,
    costPrice: 0,
    stock: 0,
    image: "",
  });

  const navigate = useNavigate();

  const save = async () => {
    await addDoc(collection(db, "products"), {
      ...form,
      createdAt: Date.now(),
    });
    navigate("/app/products");
  };

  return (
    <Box>
      <Card sx={{ p: 3, borderRadius: 3 }}>
        <TextField
          label="Product Name"
          fullWidth
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          sx={{ mb: 2 }}
        />

        <TextField
          label="SKU"
          fullWidth
          value={form.sku}
          onChange={(e) => setForm({ ...form, sku: e.target.value })}
          sx={{ mb: 2 }}
        />

        <TextField
          label="Category"
          fullWidth
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
          sx={{ mb: 2 }}
        />

        <TextField
          label="Sell Price"
          type="number"
          fullWidth
          value={form.sellPrice}
          onChange={(e) => setForm({ ...form, sellPrice: e.target.value })}
          sx={{ mb: 2 }}
        />

        <TextField
          label="Cost Price"
          type="number"
          fullWidth
          value={form.costPrice}
          onChange={(e) => setForm({ ...form, costPrice: e.target.value })}
          sx={{ mb: 2 }}
        />

        <TextField
          label="Stock"
          type="number"
          fullWidth
          value={form.stock}
          onChange={(e) => setForm({ ...form, stock: e.target.value })}
          sx={{ mb: 2 }}
        />

        <TextField
          label="Image URL"
          fullWidth
          value={form.image}
          onChange={(e) => setForm({ ...form, image: e.target.value })}
          sx={{ mb: 2 }}
        />

        <Button variant="contained" fullWidth onClick={save} sx={{ py: 1.4 }}>
          Save Product
        </Button>
      </Card>
    </Box>
  );
}
