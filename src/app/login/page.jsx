"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Mail, Lock, UserCheck, AlertCircle } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useApp } from "@/context/AppContext";
import Button from "@/components/button/Button";
import InputGroup from "@/components/InputGroup";

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login, loginWithGoogle } = useAuth();
  const { showNotification } = useApp();
  
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Get the intended redirect path or default to home
  const redirectPath = searchParams.get("redirect") || "/";

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res=await login(formData.email, formData.password);
       document.cookie = `userEmail=${res.user.email}; path=/`;
      showNotification("Successfully logged in! 👋");
      router.push(redirectPath);
    } catch (err) {
      console.error(err);
      setError("Failed to sign in. Please check your credentials.");
      showNotification("Login failed. Check your email/password.");
    } finally {
      setLoading(false);
    }
  };

  const loginAsDemo = async () => {
    setError("");
    setLoading(true);
    try {
      await login("karim@jarim.com", "12345678");
      showNotification("Logged in with Demo Account! 🚀");
      router.push(redirectPath);
    } catch (err) {
      setError("Demo account login failed.");
      showNotification("Demo login failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setError("");
    setLoading(true);
    try {
      const user=await loginWithGoogle();
       document.cookie = `userEmail=${user.email}; path=/`;
      showNotification("Welcome back! 👋");
      router.push(redirectPath);
    } catch (err) {
      console.error(err);
      setError("Google sign-in failed. Please try again.");
      showNotification("Google sign-in failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-base-200/50 py-12 px-4 sm:px-6 lg:px-8 pt-20">
      <div className="card w-full max-w-md bg-base-100 shadow-2xl border border-base-300">
        <div className="card-body p-8 sm:p-10">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-extrabold text-base-content mb-2">
              Welcome Back
            </h2>
            <p className="text-base-content/60 text-sm">
              Please enter your details to sign in
            </p>
          </div>

          {error && (
            <div className="alert alert-error rounded-xl mb-6 py-3 px-4 flex gap-3 text-sm font-medium animate-shake">
              <AlertCircle size={18} />
              <span>{error}</span>
            </div>
          )}

          <form className="space-y-6" onSubmit={handleSubmit}>
            <InputGroup 
              label="Email Address"
              id="email"
              type="email"
              icon={Mail}
              placeholder="you@example.com"
              value={formData.email}
              disabled={loading}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />

            <InputGroup 
              label="Password"
              id="password"
              type="password"
              icon={Lock}
              placeholder="••••••••"
              value={formData.password}
              disabled={loading}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              required
            />

            <div className="form-control mt-8">
              <Button 
                type="submit" 
                disabled={loading}
                className={`w-full h-12 text-lg shadow-lg shadow-primary/20 ${loading ? 'opacity-70' : ''}`}
              >
                {loading ? (
                  <span className="loading loading-spinner loading-sm"></span>
                ) : "Sign In"}
              </Button>
            </div>
          </form>

          <div className="divider text-base-content/30 text-xs my-6 uppercase tracking-widest">
            OR
          </div>

          <div className="space-y-4">
            <Button
              variant="outline"
              onClick={loginAsDemo}
              className="w-full h-12 border-primary/20 text-primary hover:bg-primary/5 flex items-center justify-center gap-3"
            >
              <UserCheck size={18} />
              Login with Demo Account
            </Button>

            <Button
              variant="outline"
              disabled={loading}
              className="w-full h-11 border-base-300 flex items-center justify-center gap-3 hover:bg-base-200"
              onClick={handleGoogleLogin}
            >
              <img
                src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
                alt="Google"
                className="w-5 h-5"
              />
              <span className="text-base-content/80">Continue with Google</span>
            </Button>
          </div>

          <div className="text-center text-sm text-base-content/60 mt-8">
            Don't have an account?{" "}
            <Link
              href="/register"
              className="text-primary font-bold hover:underline"
            >
              Register now
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
