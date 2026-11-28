
import { useState } from "react";
import { signInWithEmailAndPassword, signOut } from "firebase/auth";
import { get, ref } from "firebase/database";
import { auth, db } from "../firebase";
import { useNavigate, NavLink } from "react-router-dom";

import {
  Button,
  TextField,
  InputAdornment,
} from "@mui/material";

import { LockOutlined, EmailOutlined } from "@mui/icons-material";

export default function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const result = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      const adminSnapshot = await get(
        ref(db, `admins/${result.user.uid}`)
      );

      if (adminSnapshot.val() !== true) {
        await signOut(auth);
        setError("You do not have admin permission.");
        return;
      }

      navigate("/admin", { replace: true });
    } catch (error) {
      setError("Login failed. Check your email and password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#050505] px-5 py-12 text-white">

      <div className="w-full max-w-md rounded-2xl border border-[#00B8E8]/20 bg-[#0A111B] p-7 sm:p-10">

        <div className="mb-8 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-[#00B8E8]/10 text-[#00B8E8]">
            <LockOutlined fontSize="large" />
          </div>

          <h1 className="mt-5 text-3xl font-bold">
            Admin <span className="text-[#00B8E8]">Login</span>
          </h1>

          <p className="mt-3 text-sm text-[#AFC4D8]">
            Sign in to manage your portfolio projects.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">

          <TextField
            fullWidth
            label="Email Address"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <EmailOutlined sx={{ color: "#00B8E8" }} />
                </InputAdornment>
              ),
            }}
            sx={fieldStyle}
          />

          <TextField
            fullWidth
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <LockOutlined sx={{ color: "#00B8E8" }} />
                </InputAdornment>
              ),
            }}
            sx={fieldStyle}
          />

          {error && (
            <p className="rounded-lg bg-red-500/10 p-3 text-sm text-red-400">
              {error}
            </p>
          )}

          <Button
            fullWidth
            type="submit"
            variant="contained"
            disabled={loading}
            sx={{
              py: 1.5,
              borderRadius: "9px",
              backgroundColor: "#00B8E8",
              color: "#050505",
              fontWeight: 700,
              textTransform: "none",
              "&:hover": { backgroundColor: "#fff" },
            }}
          >
            {loading ? "Signing in..." : "Sign In"}
          </Button>

        </form>

        <NavLink
          to="/"
          className="mt-7 block text-center text-sm text-[#AFC4D8] hover:text-[#00B8E8]"
        >
          ← Back to Portfolio
        </NavLink>

      </div>
    </main>
  );
}

const fieldStyle = {
  "& .MuiInputLabel-root": { color: "#AFC4D8" },
  "& .MuiInputLabel-root.Mui-focused": { color: "#00B8E8" },
  "& .MuiOutlinedInput-root": {
    color: "#fff",
    "& fieldset": { borderColor: "#294052" },
    "&:hover fieldset": { borderColor: "#00B8E8" },
    "&.Mui-focused fieldset": { borderColor: "#00B8E8" },
  },
};
