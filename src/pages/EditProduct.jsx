import React, { useEffect, useState } from "react";
import { Box, Card, TextField, Button } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { updateProduct } from "../features/products/productSlice";
import { useNavigate, useParams } from "react-router-dom";

export default function EditProduct() {
  const { id } = useParams();
  const products = useSelector(s => s.products.products || []);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [form, setForm] = useState(null);

  useEffect(()=> {
    const p = products.find(x => x.id === id || x.sku === id);
    if (!p) navigate("/app/products");
    else setForm(p);
  }, [id, products, navigate]);

  if (!form) return null;

  const save = () => {
    dispatch(updateProduct(form));
    navigate("/app/products");
  };

  return (
    <Box>
      <Card sx={{ p: 3 }}>
        <TextField label="Name" fullWidth value={form.name} onChange={(e)=>setForm({...form,name:e.target.value})} sx={{ mb:2 }} />
        <TextField label="SKU" fullWidth value={form.sku} onChange={(e)=>setForm({...form,sku:e.target.value})} sx={{ mb:2 }} />
        <TextField label="Category" fullWidth value={form.category} onChange={(e)=>setForm({...form,category:e.target.value})} sx={{ mb:2 }} />
        <TextField label="Sell Price" type="number" fullWidth value={form.sellPrice} onChange={(e)=>setForm({...form,sellPrice:e.target.value})} sx={{ mb:2 }} />
        <TextField label="Stock" type="number" fullWidth value={form.stock} onChange={(e)=>setForm({...form,stock:e.target.value})} sx={{ mb:2 }} />
        <Button variant="contained" onClick={save}>Update Product</Button>
      </Card>
    </Box>
  );
}
