import React, { useState } from "react";
import { Box, Card, TextField, Button, Typography } from "@mui/material";
import Lottie from "lottie-react";
import { useNavigate } from "react-router-dom";
import { auth, googleProvider } from "../firebase/firebase";
import { signInWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { useDispatch } from "react-redux";
import { setUser, setError, setLoading } from "../features/auth/authSlice";
import loginAnim from "../assets/welcome.json";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const submit = async () => {
    try {
      dispatch(setLoading(true));
      const userCred = await signInWithEmailAndPassword(auth, form.email, form.password);
      dispatch(setUser({ uid: userCred.user.uid, email: userCred.user.email, name: userCred.user.displayName }));
      navigate("/app/dashboard");
    } catch (err) {
      dispatch(setError(err.message));
      alert(err.message);
    }
  };

  const google = async () => {
    try {
      dispatch(setLoading(true));
      const res = await signInWithPopup(auth, googleProvider);
      dispatch(setUser({ uid: res.user.uid, email: res.user.email, name: res.user.displayName }));
      navigate("/app/dashboard");
    } catch (err) {
      dispatch(setError(err.message));
    }
  };

  return (
    <Box sx={{ minHeight: "100vh", display: "grid", placeItems: "center", bgcolor: "#F4F6FB", p: 2 }}>
      <Card sx={{ width: 920, display: "flex", borderRadius: 3, overflow: "hidden" }}>
        <Box sx={{ width: "45%", bgcolor: "linear-gradient(180deg,#6D28D9,#4F46E5)", display: "grid", placeItems: "center" }}>
          <Lottie animationData={loginAnim} loop style={{ width: "85%" }} />
        </Box>

        <Box sx={{ p: 6, width: "55%" }}>
          <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>Welcome back</Typography>
          <Typography sx={{ color: "text.secondary", mb: 3 }}>Please sign in to continue</Typography>

          <TextField label="Email" fullWidth value={form.email} onChange={(e)=>setForm({...form,email:e.target.value})} sx={{ mb: 2 }} />
          <TextField label="Password" type="password" fullWidth value={form.password} onChange={(e)=>setForm({...form,password:e.target.value})} sx={{ mb: 3 }} />

          <Button variant="contained" fullWidth onClick={submit} sx={{ mb: 2 }}>Sign In</Button>
          <Button variant="outlined" fullWidth onClick={google}>Sign in with Google</Button>

          <Box sx={{ mt: 2 }}>
            <Typography>Don’t have an account? <a href="/register">Register</a></Typography>
          </Box>
        </Box>
      </Card>
    </Box>
  );
}
