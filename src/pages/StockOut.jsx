import { useEffect, useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  TextField,
  MenuItem,
  Table,
  TableRow,
  TableHead,
  TableCell,
  TableBody
} from "@mui/material";

import { motion } from "framer-motion";
import { Download, PackageMinus } from "lucide-react";

import { db } from "../firebase/firebase";
import { collection, getDocs, addDoc } from "firebase/firestore";

export default function StockOut() {
  const [products, setProducts] = useState([]);
  const [stockOutList, setStockOutList] = useState([]);

  const [form, setForm] = useState({
    productId: "",
    qty: "",
  });

  const fetchData = async () => {
    const snapProducts = await getDocs(collection(db, "products"));
    const snapStockOut = await getDocs(collection(db, "stockOut"));

    setProducts(snapProducts.docs.map((d) => ({ id: d.id, ...d.data() })));
    setStockOutList(snapStockOut.docs.map((d) => ({ id: d.id, ...d.data() })));
  };

  const save = async () => {
    if (!form.productId || !form.qty) return;

    const product = products.find((p) => p.id === form.productId);

    await addDoc(collection(db, "stockOut"), {
      productId: form.productId,
      productName: product.name,
      qty: Number(form.qty),
      createdAt: Date.now(),
    });

    setForm({ productId: "", qty: "" });
    fetchData();
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <Box component={motion.div} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <Typography variant="h4" fontWeight={700} sx={{ mb: 3 }}>
        Stock Out
      </Typography>

      <Card sx={{ p: 3, mb: 3, borderRadius: 3 }}>
        <CardContent sx={{ display: "flex", gap: 2 }}>
          <TextField
            select
            label="Select Product"
            fullWidth
            value={form.productId}
            onChange={(e) => setForm({ ...form, productId: e.target.value })}
          >
            {products.map((p) => (
              <MenuItem key={p.id} value={p.id}>
                {p.name}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            label="Quantity"
            type="number"
            fullWidth
            value={form.qty}
            onChange={(e) => setForm({ ...form, qty: e.target.value })}
          />

          <Button
            variant="contained"
            startIcon={<Download size={18} />}
            onClick={save}
            sx={{ borderRadius: 2 }}
          >
            Cut
          </Button>
        </CardContent>
      </Card>

      <Card sx={{ borderRadius: 3 }}>
        <CardContent>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell><b>Product</b></TableCell>
                <TableCell><b>Qty</b></TableCell>
                <TableCell><b>Date</b></TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {stockOutList.map((s) => (
                <TableRow
                  key={s.id}
                  component={motion.tr}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <TableCell>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <PackageMinus size={18} /> {s.productName}
                    </Box>
                  </TableCell>
                  <TableCell>{s.qty}</TableCell>
                  <TableCell>{new Date(s.createdAt).toLocaleString()}</TableCell>
                </TableRow>
              ))}

              {stockOutList.length === 0 && (
                <TableRow>
                  <TableCell colSpan={3} align="center" sx={{ py: 3 }}>
                    No stock-out records yet
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </Box>
  );
}
