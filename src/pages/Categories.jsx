import { useEffect, useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  TextField,
  IconButton,
  Table,
  TableRow,
  TableHead,
  TableCell,
  TableBody
} from "@mui/material";

import { motion } from "framer-motion";
import { PlusCircle, Folder, Trash2 } from "lucide-react";

import { db } from "../firebase/firebase";
import { collection, getDocs, addDoc, deleteDoc, doc } from "firebase/firestore";

export default function Categories() {
  const [name, setName] = useState("");
  const [categories, setCategories] = useState([]);

  const fetchCategories = async () => {
    const snap = await getDocs(collection(db, "categories"));
    const data = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    setCategories(data);
  };

  const save = async () => {
    if (!name.trim()) return;
    await addDoc(collection(db, "categories"), {
      name,
      createdAt: Date.now(),
    });
    setName("");
    fetchCategories();
  };

  const remove = async (id) => {
    await deleteDoc(doc(db, "categories", id));
    fetchCategories();
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  return (
    <Box component={motion.div} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <Typography variant="h4" fontWeight={700} sx={{ mb: 3 }}>
        Categories
      </Typography>

      <Card sx={{ mb: 3, p: 2, borderRadius: 3 }}>
        <CardContent sx={{ display: "flex", gap: 2 }}>
          <TextField
            label="New Category"
            fullWidth
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <Button
            variant="contained"
            startIcon={<PlusCircle size={18} />}
            onClick={save}
            sx={{ textTransform: "none", borderRadius: 2 }}
          >
            Add
          </Button>
        </CardContent>
      </Card>

      <Card sx={{ borderRadius: 3 }}>
        <CardContent>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell><b>Category</b></TableCell>
                <TableCell align="right"><b>Actions</b></TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {categories.map((c) => (
                <TableRow
                  key={c.id}
                  component={motion.tr}
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                >
                  <TableCell>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <Folder size={20} /> {c.name}
                    </Box>
                  </TableCell>

                  <TableCell align="right">
                    <IconButton color="error" onClick={() => remove(c.id)}>
                      <Trash2 size={18} />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}

              {categories.length === 0 && (
                <TableRow>
                  <TableCell align="center" colSpan={2} sx={{ py: 3 }}>
                    No categories added yet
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
