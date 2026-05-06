"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mail, Lock, User, AlertCircle, Camera, Upload, X, ShieldCheck } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useApp } from "@/context/AppContext";
import Button from "@/components/button/Button";
import InputGroup from "@/components/InputGroup";
import { imageUpload } from "@/lib/Utility";
import { postUser } from "@/actions/server/auth";


const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function getPasswordStrength(password) {
  if (!password) return null;
  let score = 0;
  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  if (score <= 1) return { label: "Weak", color: "bg-error",   text: "text-error",   bars: 1 };
  if (score === 2) return { label: "Fair", color: "bg-warning", text: "text-warning", bars: 2 };
  if (score === 3) return { label: "Good", color: "bg-info",    text: "text-info",    bars: 3 };
  return             { label: "Strong", color: "bg-success", text: "text-success", bars: 4 };
}


export default function RegisterForm() {
  const router = useRouter();
  const { signup, loginWithGoogle } = useAuth();
  const { showNotification } = useApp();
  const fileInputRef = useRef(null);

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  const [formData, setFormData] = useState({ name: "", email: "", password: "" });


  const passwordStrength = getPasswordStrength(formData.password);
  const emailValid = formData.email === "" || EMAIL_REGEX.test(formData.email);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        setError("Image size should be less than 2MB");
        return;
      }
      setError("");
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setImageFile(null);
    setImagePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleGoogleAuth = async () => {
    setError("");
    setLoading(true);
    try {
      await loginWithGoogle();
       const user = result.user;

    const payload = {
      name: user.displayName,
      email: user.email,
      image: user.photoURL,
    };
    await postUser(payload);
      showNotification("Welcome to LearnHub! 🎉");
      router.push("/");
    } catch (err) {
      console.error(err);
      setError("Google sign-in failed. Please try again.");
      showNotification("Google sign-in failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

  
    if (!EMAIL_REGEX.test(formData.email)) {
      setError("Please enter a valid email address.");
      showNotification("Invalid email address.");
      return;
    }
    if (formData.password.length < 8) {
      setError("Password must be at least 8 characters long.");
      showNotification("Password too short.");
      return;
    }

    setLoading(true);
    try {
      const photoURL = imageFile ? await imageUpload(imageFile) : null;
       await signup(
      formData.email,
      formData.password,
      formData.name,
      photoURL
    );
     await postUser({
      email: formData.email,
      name: formData.name,
      image: photoURL,
    });
      showNotification("Account created! Welcome to LearnHub! 🚀");
      router.push("/");
    } catch (err) {
      console.error(err);
      setError(err.message || "Failed to create an account. Email might already be in use.");
      showNotification("Registration failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-base-200 py-12 px-4 sm:px-6 lg:px-8 pt-20">
      <div className="card w-full max-w-md bg-base-100 shadow-2xl border border-base-300">
        <div className="card-body p-8 sm:p-10">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-extrabold text-base-content mb-2">Create Account</h2>
            <p className="text-base-content/60 text-sm">Join LearnHub and start your journey today</p>
          </div>

          {error && (
            <div className="alert alert-error rounded-xl mb-6 py-3 px-4 flex gap-3 text-sm font-medium">
              <AlertCircle size={18} />
              <span>{error}</span>
            </div>
          )}

          <form className="space-y-5" onSubmit={handleSubmit}>
            {/* Full Name */}
            <InputGroup
              label="Full Name"
              id="name"
              type="text"
              icon={User}
              placeholder="John Doe"
              value={formData.name}
              disabled={loading}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />

            {/* Email with inline validation hint */}
            <div>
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
              {formData.email && !emailValid && (
                <p className="mt-1.5 text-xs text-error flex items-center gap-1">
                  <AlertCircle size={12} /> Please enter a valid email address
                </p>
              )}
            </div>

            {/* Profile Picture */}
            <div className="form-control w-full">
              <label className="label pb-1.5">
                <span className="label-text font-bold text-base-content/70 text-xs uppercase tracking-wider">
                  Profile Picture
                </span>
              </label>
              <div
                onClick={() => fileInputRef.current?.click()}
                className={`relative group cursor-pointer flex items-center gap-4 p-3 border-2 border-dashed rounded-xl transition-all duration-300 ${
                  imagePreview
                    ? "border-primary/50 bg-primary/5"
                    : "border-base-300 bg-base-200/30 hover:bg-base-200 hover:border-primary/40"
                }`}
              >
                <div className="relativeshrink-0">
                  {imagePreview ? (
                    <div className="relative w-16 h-16">
                      <img
                        src={imagePreview}
                        alt="Preview"
                        className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-md"
                      />
                      <button
                        type="button"
                        onClick={(e) => { e.stopPropagation(); removeImage(); }}
                        className="absolute -top-1 -right-1 bg-error text-error-content p-1 rounded-full shadow-lg hover:scale-110 transition-transform z-10"
                      >
                        <X size={12} />
                      </button>
                    </div>
                  ) : (
                    <div className="w-16 h-16 rounded-full bg-base-100 flex items-center justify-center text-primary shadow-inner border border-base-300 group-hover:scale-105 transition-transform">
                      <Camera size={24} />
                    </div>
                  )}
                </div>

                <div className="grow">
                  {!imagePreview && (
                    <div className="flex flex-col">
                      <p className="text-sm font-bold text-base-content/80 group-hover:text-primary transition-colors">Add your photo</p>
                      <p className="text-[10px] text-base-content/40 uppercase font-semibold">JPG, PNG • Max 2MB</p>
                    </div>
                  )}
                </div>

                <div className="mr-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Upload size={18} className="text-primary" />
                </div>

                <input ref={fileInputRef} type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
              </div>
            </div>

            {/* Password with strength meter */}
            <div>
              <InputGroup
                label="Password"
                id="password"
                type="password"
                icon={Lock}
                placeholder="Min. 8 characters"
                value={formData.password}
                disabled={loading}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                required
              />

              {formData.password && (
                <div className="mt-7 space-y-1.5">
                  {/* Strength bars */}
                  <div className="flex gap-1">
                    {[1, 2, 3, 4].map((bar) => (
                      <div
                        key={bar}
                        className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                          passwordStrength && bar <= passwordStrength.bars
                            ? passwordStrength.color
                            : "bg-base-300"
                        }`}
                      />
                    ))}
                  </div>
                  {/* Label + tip */}
                  <div className="flex items-center justify-between">
                    <span className={`text-xs font-bold flex items-center gap-1 ${passwordStrength?.text}`}>
                      <ShieldCheck size={12} />
                      {passwordStrength?.label}
                    </span>
                    {formData.password.length < 8 && (
                      <span className="text-[10px] text-base-content/40">
                        {8 - formData.password.length} more character{8 - formData.password.length !== 1 ? "s" : ""} needed
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Submit */}
            <div className="form-control mt-6">
              <Button
                type="submit"
                disabled={loading}
                className={`w-full h-12 text-lg shadow-lg shadow-primary/20 ${loading ? "opacity-70" : ""}`}
              >
                {loading ? <span className="loading loading-spinner loading-sm"></span> : "Register"}
              </Button>
            </div>
          </form>

          <div className="divider text-base-content/30 text-xs my-8 uppercase tracking-widest">OR</div>

          <div className="text-center text-sm text-base-content/60">
            Already have an account?{" "}
            <Link href="/login" className="text-primary font-bold hover:underline">Sign in</Link>
          </div>

          <div className="mt-6">
            <Button
              variant="outline"
              disabled={loading}
              className="w-full h-11 border-base-300 flex items-center justify-center gap-3 hover:bg-base-200"
              onClick={handleGoogleAuth}
            >
              <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" className="w-5 h-5" />
              <span className="text-base-content/80">Continue with Google</span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
