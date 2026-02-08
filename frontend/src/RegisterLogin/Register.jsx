import React from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  Divider,
  Stack,
} from "@mui/material";
import { motion } from "framer-motion";
import GoogleIcon from "@mui/icons-material/Google";
import axios from "axios";
import { GoogleLogin } from "@react-oauth/google";

export default function Register() {
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);

  const handleContinue = () => {
    if (!email) {
      alert("Please enter an email address");
      return;
    }
    setShowPassword(true);
  };

  const sendRegisterData = async () => {
    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/register",
        {
          email,
          password,
        }
      );
      localStorage.setItem("userId", response.data.user._id);
      localStorage.setItem("userEmail", response.data.user.email);
      console.log("REGISTER SUCCESS:", response.data);
      alert("Registered Successfully!");
    } catch (err) {
      if (err.response) alert(err.response.data.message);
      else alert("Server not responding");
    }
  };

  // ⭐ Google Login Handler
  const handleGoogleLogin = async (credentialResponse) => {
    try {
      const token = credentialResponse.credential;

      const response = await axios.post(
        "http://localhost:5000/api/auth/google-login",
        { token }
      );
      const user = response.data.user;
      // 🔥 SAVE USER ID HERE
      localStorage.setItem("userId", response.data.user._id);
      localStorage.setItem("userEmail", response.data.user.email);
      // Save token also
      localStorage.setItem("token", response.data.token);

      window.location.href = "/collabify";
    } catch (err) {
      console.error("GOOGLE LOGIN ERROR", err);
      alert("Google login failed!");
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "#f4f5f7",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        px: 2,
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        style={{ width: "100%", maxWidth: "420px" }}
      >
        <Box
          sx={{
            backgroundColor: "#fff",
            p: 4,
            borderRadius: 3,
            boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
            textAlign: "center",
          }}
        >
          <Typography variant="h4" fontWeight={800} sx={{ mb: 1 }}>
            Collabify
          </Typography>

          <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
            Capturing your details...
          </Typography>

          <TextField
            fullWidth
            label="Enter your email"
            variant="outlined"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            sx={{ mb: 3 }}
          />

          {!showPassword && (
            <Button
              fullWidth
              variant="contained"
              size="large"
              sx={{
                py: 1.3,
                fontWeight: 600,
                textTransform: "none",
                mb: 2,
              }}
              onClick={handleContinue}
            >
              Continue with Email
            </Button>
          )}

          {showPassword && (
            <>
              <TextField
                fullWidth
                type="password"
                label="Create a password"
                variant="outlined"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                sx={{ mb: 3 }}
              />

              <Button
                fullWidth
                variant="contained"
                size="large"
                sx={{
                  py: 1.3,
                  fontWeight: 600,
                  textTransform: "none",
                  mb: 2,
                }}
                onClick={sendRegisterData}
              >
                Register
              </Button>
            </>
          )}

          <Stack direction="row" alignItems="center" sx={{ mb: 2 }}>
            <Divider sx={{ flexGrow: 1 }} />
            <Typography
              sx={{
                mx: 2,
                color: "text.secondary",
                fontSize: "0.9rem",
                fontWeight: 500,
              }}
            >
              or
            </Typography>
            <Divider sx={{ flexGrow: 1 }} />
          </Stack>

          {/* ⭐ REPLACED GOOGLE BUTTON */}
          <GoogleLogin
            onSuccess={handleGoogleLogin}
            onError={() => alert("Google Login Failed")}
          />
        </Box>
      </motion.div>
    </Box>
  );
}
