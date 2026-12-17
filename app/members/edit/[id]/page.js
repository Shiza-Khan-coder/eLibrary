"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Users,
  User,
  Mail,
  Phone,
  Hash,
  ShieldCheck,
  Save,
  Loader2,
} from "lucide-react";
import { motion } from "framer-motion";

export default function EditMemberPage() {
  const { id } = useParams();
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    memberId: "",
    status: "Active",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;

    const fetchMember = async () => {
      try {
        setLoading(true);

        const res = await fetch(`/api/members/${id}`);
        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.message || "Failed to fetch member");
        }

        setForm({
          name: data.name || "",
          email: data.email || "",
          phone: data.phone || "",
          memberId: data.memberId || "",
          status: data.status || "Active",
        });
      } catch (err) {
        console.error(err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchMember();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSaving(true);
    setError("");

    try {
      const res = await fetch(`/api/members/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to update member");
      }

      router.push("/members");
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F5F3EE]">
        <div className="flex items-center gap-3 text-[#607A45]">
          <Loader2 size={25} className="animate-spin" />
          <span className="text-sm font-medium">
            Loading member...
          </span>
        </div>
      </main>
    );
  }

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
        {/* Navigation */}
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
              Refine Member
              <span className="block text-[#607A45]">
                Information.
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-6 text-[#667067] md:text-base">
              Update the member details and keep your library records
              accurate and organized.
            </p>
          </div>

          {/* Dashboard-style glows */}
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
                Update the information below.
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
                  className="w-full rounded-xl border border-[#304A28]/10 bg-[#F7F6F1] py-3.5 pl-11 pr-4 text-sm text-[#17221D] outline-none transition focus:border-[#718B50]/40 focus:bg-white focus:ring-4 focus:ring-[#718B50]/10"
                />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#59645B]">
                Phone
              </label>

              <div className="relative">
                <Phone
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#899187]"
                />

                <input
                  type="text"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Enter phone number"
                  className="w-full rounded-xl border border-[#304A28]/10 bg-[#F7F6F1] py-3.5 pl-11 pr-4 text-sm text-[#17221D] outline-none transition focus:border-[#718B50]/40 focus:bg-white focus:ring-4 focus:ring-[#718B50]/10"
                />
              </div>
            </div>

            {/* Member ID */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#59645B]">
                Member ID
              </label>

              <div className="relative">
                <Hash
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#899187]"
                />

                <input
                  type="text"
                  name="memberId"
                  value={form.memberId}
                  onChange={handleChange}
                  placeholder="Enter member ID"
                  className="w-full rounded-xl border border-[#304A28]/10 bg-[#F7F6F1] py-3.5 pl-11 pr-4 text-sm text-[#17221D] outline-none transition focus:border-[#718B50]/40 focus:bg-white focus:ring-4 focus:ring-[#718B50]/10"
                />
              </div>
            </div>

            {/* Status */}
            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-semibold text-[#59645B]">
                Status
              </label>

              <div className="relative">
                <ShieldCheck
                  size={18}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#899187]"
                />

                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                  className="w-full appearance-none rounded-xl border border-[#304A28]/10 bg-[#F7F6F1] py-3.5 pl-11 pr-4 text-sm text-[#17221D] outline-none transition focus:border-[#718B50]/40 focus:bg-white focus:ring-4 focus:ring-[#718B50]/10"
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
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
              disabled={saving}
              className="flex items-center justify-center gap-2 rounded-xl bg-[#304A28] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#304A28]/15 transition hover:bg-[#496335] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Updating...
                </>
              ) : (
                <>
                  <Save size={18} />
                  Update Member
                </>
              )}
            </button>
          </div>
        </motion.form>
      </div>
    </main>
  );
}