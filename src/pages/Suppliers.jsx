import { useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  TextField,
  IconButton,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
} from "@mui/material";

import { motion } from "framer-motion";
import { PlusCircle, Phone, Mail, Trash2 } from "lucide-react";

export default function Suppliers() {
  const [suppliers, setSuppliers] = useState([
    { id: 1, name: "Tech Supplies Co.", phone: "123-456", email: "tech@gmail.com" },
  ]);

  const [form, setForm] = useState({ name: "", phone: "", email: "" });

  const addSupplier = () => {
    setSuppliers([
      ...suppliers,
      { id: Date.now(), ...form }
    ]);
    setForm({ name: "", phone: "", email: "" });
  };

  const deleteSupplier = (id) => {
    setSuppliers(suppliers.filter((s) => s.id !== id));
  };

  return (
    <Box component={motion.div} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <Typography variant="h4" fontWeight={600} sx={{ mb: 3 }}>
        Suppliers
      </Typography>

      <Card sx={{ p: 3, mb: 4, borderRadius: 3 }}>
        <Typography variant="h6" fontWeight={500} sx={{ mb: 2 }}>
          Add New Supplier
        </Typography>

        <TextField
          label="Supplier Name"
          fullWidth
          sx={{ mb: 2 }}
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <TextField
          label="Phone"
          fullWidth
          sx={{ mb: 2 }}
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
        />

        <TextField
          label="Email"
          fullWidth
          sx={{ mb: 2 }}
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <Button
          variant="contained"
          startIcon={<PlusCircle />}
          sx={{ borderRadius: 2, textTransform: "none" }}
          onClick={addSupplier}
        >
          Add Supplier
        </Button>
      </Card>

      <Card sx={{ borderRadius: 3 }}>
        <CardContent>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell><b>Name</b></TableCell>
                <TableCell><b>Phone</b></TableCell>
                <TableCell><b>Email</b></TableCell>
                <TableCell align="right"><b>Actions</b></TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {suppliers.map((sup) => (
                <TableRow
                  key={sup.id}
                  component={motion.tr}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                >
                  <TableCell>{sup.name}</TableCell>
                  <TableCell><Phone size={16} /> {sup.phone}</TableCell>
                  <TableCell><Mail size={16} /> {sup.email}</TableCell>

                  <TableCell align="right">
                    <IconButton color="error" onClick={() => deleteSupplier(sup.id)}>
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
}
