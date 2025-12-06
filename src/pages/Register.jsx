import React, { useState } from "react";
import { Box, Card, TextField, Button, Typography } from "@mui/material";
import Lottie from "lottie-react";
import { useNavigate } from "react-router-dom";
import { auth } from "../firebase/firebase";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { useDispatch } from "react-redux";
import { setUser, setError, setLoading } from "../features/auth/authSlice";
import loginAnim from "../assets/login.json";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const submit = async () => {
    try {
      dispatch(setLoading(true));
      const userCred = await createUserWithEmailAndPassword(auth, form.email, form.password);
      await updateProfile(userCred.user, { displayName: form.name });
      dispatch(setUser({ uid: userCred.user.uid, email: userCred.user.email, name: form.name }));
      navigate("/app/dashboard");
    } catch (err) {
      dispatch(setError(err.message));
      alert(err.message);
    }
  };

  return (
    <Box sx={{ minHeight: "100vh", display: "grid", placeItems: "center", bgcolor: "#F4F6FB", p: 2 }}>
      <Card sx={{ width: 920, display: "flex", borderRadius: 3, overflow: "hidden" }}>
        <Box sx={{ width: "45%", bgcolor: "linear-gradient(180deg,#6D28D9,#4F46E5)", display: "grid", placeItems: "center" }}>
          <Lottie animationData={loginAnim} loop style={{ width: "85%" }} />
        </Box>

        <Box sx={{ p: 6, width: "55%" }}>
          <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>Create Your Account</Typography>
          <TextField label="Full Name" fullWidth value={form.name} onChange={(e)=>setForm({...form,name:e.target.value})} sx={{ mb: 2 }} />
          <TextField label="Email" fullWidth value={form.email} onChange={(e)=>setForm({...form,email:e.target.value})} sx={{ mb: 2 }} />
          <TextField label="Password" type="password" fullWidth value={form.password} onChange={(e)=>setForm({...form,password:e.target.value})} sx={{ mb: 3 }} />

          <Button variant="contained" fullWidth onClick={submit} sx={{ mb: 2 }}>Sign Up</Button>

          <Box sx={{ mt: 2 }}>
            <Typography>Already have an account? <a href="/login">Login</a></Typography>
          </Box>
        </Box>
      </Card>
    </Box>
  );
}
