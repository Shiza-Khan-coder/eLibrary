"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Users,
  User,
  Mail,
  Lock,
  Shield,
  Save,
  Loader2,
} from "lucide-react";
import { motion } from "framer-motion";

export default function AddMemberPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "user",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/members", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || data.message || "Failed to create member"
        );
      }

      router.push("/members");
    } catch (error) {
      console.error("ADD MEMBER ERROR:", error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#F5F3EE] text-[#17221D]">
      {/* Background atmosphere */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <motion.div
          animate={{
            x: [0, 25, 0],
            y: [0, -20, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -left-32 top-20 h-72 w-72 rounded-full bg-[#E8EBD9]/80 blur-3xl"
        />

        <motion.div
          animate={{
            x: [0, -20, 0],
            y: [0, 25, 0],
          }}
          transition={{
            duration: 14,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -right-32 top-80 h-80 w-80 rounded-full bg-[#dfe6d2]/70 blur-3xl"
        />
      </div>

      <div className="relative mx-auto max-w-5xl px-5 py-6 md:px-8 lg:px-10">
        {/* Top navigation */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => router.push("/members")}
            className="group flex items-center gap-2 rounded-full border border-[#304A28]/10 bg-white/70 px-4 py-2.5 text-sm font-medium text-[#304A28] shadow-sm backdrop-blur-sm transition-all hover:-translate-x-0.5 hover:bg-white"
          >
            <ArrowLeft
              size={16}
              className="transition-transform duration-300 group-hover:-translate-x-0.5"
            />
            Back to Members
          </button>

          <button
            type="button"
            onClick={() => router.push("/")}
            className="group flex items-center gap-2 rounded-full border border-[#304A28]/10 bg-white/70 px-4 py-2.5 text-sm font-medium text-[#304A28] shadow-sm backdrop-blur-sm transition-all hover:bg-white"
          >
            Dashboard
            <ArrowUpRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </button>
        </div>

        {/* Header */}
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-[2rem] border border-[#304A28]/10 bg-white/75 px-6 py-8 shadow-[0_20px_60px_rgba(48,74,40,0.08)] backdrop-blur-xl md:px-9 md:py-10"
        >
          <div className="relative z-10">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#E8EBD9] px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#496335]">
              <Users size={14} />
              Member Management
            </div>

            <h1 className="max-w-2xl text-4xl font-semibold leading-tight tracking-[-0.04em] text-[#17221D] md:text-5xl">
              Add a New
              <span className="block text-[#607A45]">
                Library Member.
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-6 text-[#667067] md:text-base">
              Create a member account and keep your library community
              beautifully organized.
            </p>
          </div>

          {/* Dashboard-style floating glows */}
          <motion.div
            animate={{
              x: [0, 25, 0],
              y: [0, 18, 0],
              scale: [1, 1.06, 1],
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="pointer-events-none absolute -right-24 -top-28 h-[360px] w-[360px] rounded-full bg-[#D5DEC0]/70 blur-3xl"
          />

          <motion.div
            animate={{
              x: [0, -25, 0],
              y: [0, -15, 0],
            }}
            transition={{
              duration: 14,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="pointer-events-none absolute -bottom-32 left-[35%] h-[300px] w-[400px] rounded-full bg-white/60 blur-3xl"
          />

          {/* Filled waves */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-32 overflow-hidden sm:h-40"
          >
            <motion.svg
              viewBox="0 0 2880 120"
              preserveAspectRatio="none"
              animate={{ x: ["0%", "-50%"] }}
              transition={{
                duration: 18,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute bottom-0 left-0 h-2/4 w-[200%] opacity-70"
            >
              <path
                fill="#7ead5a"
                d="M0 60 C180 10 540 110 720 60 C900 10 1260 110 1440 60 C1620 10 1980 110 2160 60 C2340 10 2700 110 2880 60 V120 H0 Z"
              />
            </motion.svg>

            <motion.svg
              viewBox="0 0 2880 120"
              preserveAspectRatio="none"
              animate={{ x: ["-50%", "0%"] }}
              transition={{
                duration: 13,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute bottom-0 left-0 h-1/3 w-[200%] opacity-70"
            >
              <path
                fill="#678054"
                d="M0 60 C180 10 540 110 720 60 C900 10 1260 110 1440 60 C1620 10 1980 110 2160 60 C2340 10 2700 110 2880 60 V120 H0 Z"
              />
            </motion.svg>
          </div>
        </motion.section>

        {/* Error */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 rounded-2xl border border-red-200 bg-red-50/90 p-4 text-sm font-medium text-red-600 shadow-sm"
          >
            {error}
          </motion.div>
        )}

        {/* Form */}
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.5 }}
          onSubmit={handleSubmit}
          className="mt-6 overflow-hidden rounded-[2rem] border border-[#304A28]/10 bg-white/80 p-6 shadow-[0_20px_60px_rgba(48,74,40,0.07)] backdrop-blur-xl md:p-8"
        >
          <div className="mb-7 flex items-center gap-3 border-b border-[#304A28]/8 pb-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E8EBD9] text-[#496335]">
              <Users size={22} />
            </div>

            <div>
              <h2 className="text-xl font-semibold text-[#17221D]">
                Member Details
              </h2>
              <p className="mt-1 text-sm text-[#7A837B]">
                Enter the account information below.
              </p>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {/* Name */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#59645B]">
                Full Name
              </label>

              <div className="relative">
                <User
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#899187]"
                />

                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter member name"
                  required
                  className="w-full rounded-xl border border-[#304A28]/10 bg-[#F7F6F1] py-3.5 pl-11 pr-4 text-sm text-[#17221D] outline-none transition focus:border-[#718B50]/40 focus:bg-white focus:ring-4 focus:ring-[#718B50]/10"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#59645B]">
                Email
              </label>

              <div className="relative">
                <Mail
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#899187]"
                />

                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Enter email address"
                  required
                  className="w-full rounded-xl border border-[#304A28]/10 bg-[#F7F6F1] py-3.5 pl-11 pr-4 text-sm text-[#17221D] outline-none transition focus:border-[#718B50]/40 focus:bg-white focus:ring-4 focus:ring-[#718B50]/10"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#59645B]">
                Password
              </label>

              <div className="relative">
                <Lock
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#899187]"
                />

                <input
                  type="password"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Minimum 6 characters"
                  minLength={6}
                  required
                  className="w-full rounded-xl border border-[#304A28]/10 bg-[#F7F6F1] py-3.5 pl-11 pr-4 text-sm text-[#17221D] outline-none transition focus:border-[#718B50]/40 focus:bg-white focus:ring-4 focus:ring-[#718B50]/10"
                />
              </div>

              <p className="mt-2 text-xs text-[#899187]">
                Use at least 6 characters for the account password.
              </p>
            </div>

            {/* Role */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#59645B]">
                Role
              </label>

              <div className="relative">
                <Shield
                  size={18}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#899187]"
                />

                <select
                  name="role"
                  value={form.role}
                  onChange={handleChange}
                  className="w-full appearance-none rounded-xl border border-[#304A28]/10 bg-[#F7F6F1] py-3.5 pl-11 pr-4 text-sm text-[#17221D] outline-none transition focus:border-[#718B50]/40 focus:bg-white focus:ring-4 focus:ring-[#718B50]/10"
                >
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
            </div>
          </div>

          {/* Buttons */}
          <div className="mt-8 flex flex-col-reverse gap-3 border-t border-[#304A28]/8 pt-6 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={() => router.push("/members")}
              className="rounded-xl border border-[#304A28]/10 bg-[#F5F3EE] px-6 py-3 text-sm font-semibold text-[#59645B] transition hover:bg-[#e9ebe4]"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="flex items-center justify-center gap-2 rounded-xl bg-[#304A28] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#304A28]/15 transition hover:bg-[#496335] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save size={18} />
                  Add Member
                </>
              )}
            </button>
          </div>
        </motion.form>
      </div>
    </main>
  );
}