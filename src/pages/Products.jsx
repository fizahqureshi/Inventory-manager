import { useEffect, useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  IconButton,
  TextField,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Avatar,
} from "@mui/material";

import { motion } from "framer-motion";
import { PlusCircle, Edit, Trash2, Search } from "lucide-react";

import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";

import { db } from "../firebase/firebase";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";

import { setProducts } from "../features/products/productSlice";

const Products = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { products } = useSelector((state) => state.products);

  const [search, setSearch] = useState("");

  const fetchProducts = async () => {
    const snap = await getDocs(collection(db, "products"));
    const data = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    dispatch(setProducts(data));
  };

  const removeProduct = async (id) => {
    await deleteDoc(doc(db, "products", id));
    fetchProducts();
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Box component={motion.div} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 3 }}>
        <Typography variant="h4" fontWeight={600}>
          Products
        </Typography>

        <Button
          variant="contained"
          startIcon={<PlusCircle size={18} />}
          onClick={() => navigate("/app/add-product")}
          sx={{ borderRadius: 2, textTransform: "none" }}
        >
          Add Product
        </Button>
      </Box>

      <Card sx={{ mb: 3, borderRadius: 3 }}>
        <CardContent sx={{ display: "flex", gap: 2 }}>
          <Search size={20} />
          <TextField
            fullWidth
            variant="standard"
            placeholder="Search products..."
            onChange={(e) => setSearch(e.target.value)}
          />
        </CardContent>
      </Card>

      <Card sx={{ borderRadius: 3 }}>
        <CardContent>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell><b>Image</b></TableCell>
                <TableCell><b>Name</b></TableCell>
                <TableCell><b>Category</b></TableCell>
                <TableCell><b>Stock</b></TableCell>
                <TableCell><b>Price</b></TableCell>
                <TableCell align="right"><b>Actions</b></TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {filtered.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} align="center" sx={{ py: 4 }}>
                    No products found
                  </TableCell>
                </TableRow>
              )}

              {filtered.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>
                    <Avatar
                      src={item.image || "https://via.placeholder.com/60"}
                      variant="rounded"
                      sx={{ width: 55, height: 55 }}
                    />
                  </TableCell>

                  <TableCell>{item.name}</TableCell>
                  <TableCell>{item.category}</TableCell>
                  <TableCell>{item.stock}</TableCell>
                  <TableCell>Rs {item.sellPrice}</TableCell>

                  <TableCell align="right">
                    <IconButton
                      color="primary"
                      onClick={() =>
                        navigate(`/app/edit-product/${item.id}`)
                      }
                    >
                      <Edit size={18} />
                    </IconButton>

                    <IconButton
                      color="error"
                      onClick={() => removeProduct(item.id)}
                    >
                      <Trash2 size={18} />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </Box>
  );
};

export default Products;
