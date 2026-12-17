"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  Search,
  Users,
  User,
  Mail,
  Shield,
  Pencil,
  Trash2,
  Plus,
  Loader2,
  X,
  AlertTriangle,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function MembersPage() {
  const router = useRouter();

  const [members, setMembers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleteMember, setDeleteMember] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await fetch("/api/members");
      const data = await res.json();

      if (!res.ok) {
        throw new Error(
          data.message || data.error || "Failed to fetch members"
        );
      }

      setMembers(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("FETCH MEMBERS ERROR:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteMember) return;

    try {
      setDeleting(true);

      const res = await fetch(`/api/members/${deleteMember._id}`, {
        method: "DELETE",
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(
          data.message || data.error || "Failed to delete member"
        );
      }

      setMembers((prev) =>
        prev.filter((member) => member._id !== deleteMember._id)
      );

      setDeleteMember(null);
    } catch (err) {
      console.error("DELETE MEMBER ERROR:", err);
      setError(err.message);
      setDeleteMember(null);
    } finally {
      setDeleting(false);
    }
  };

  const filteredMembers = members.filter((member) => {
    const query = search.toLowerCase().trim();

    if (!query) return true;

    return (
      member.name?.toLowerCase().includes(query) ||
      member.email?.toLowerCase().includes(query) ||
      member.role?.toLowerCase().includes(query)
    );
  });

  const activeMembers = members.filter(
    (member) => member.status !== "Inactive"
  ).length;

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

      <div className="relative mx-auto max-w-7xl px-5 py-6 md:px-8 lg:px-10">
        {/* Dashboard button */}
        <div className="mb-5 flex items-center">
          <button
            type="button"
            onClick={() => router.push("/")}
            className="group flex items-center gap-2 rounded-full border border-[#304A28]/10 bg-white/70 px-4 py-2.5 text-sm font-medium text-[#304A28] shadow-sm backdrop-blur-sm transition-all hover:-translate-x-0.5 hover:bg-white"
          >
            <ArrowUpRight
              size={15}
              className="rotate-[225deg] transition-transform duration-300 group-hover:-translate-x-0.5"
            />
            Dashboard
          </button>
        </div>

        {/* Header */}
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-[2rem] border border-[#304A28]/10 bg-white/75 px-6 py-8 shadow-[0_20px_60px_rgba(48,74,40,0.08)] backdrop-blur-xl md:px-9 md:py-10"
        >
          <div className="relative z-10 flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#E8EBD9] px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#496335]">
                <Users size={14} />
                Library Management
              </div>

              <h1 className="max-w-2xl text-4xl font-semibold leading-tight tracking-[-0.04em] text-[#17221D] md:text-5xl">
                Your Members,
                <span className="block text-[#607A45]">
                  Beautifully Organized.
                </span>
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-6 text-[#667067] md:text-base">
                Manage your library community, keep member records organized,
                and quickly find the people you need.
              </p>
            </div>

            <button
              type="button"
              onClick={() => router.push("/members/add")}
              className="group flex w-full items-center justify-center gap-2 rounded-2xl bg-[#304A28] px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#304A28]/15 transition-all hover:-translate-y-0.5 hover:bg-[#496335] lg:w-auto"
            >
              <Plus
                size={18}
                className="transition-transform duration-300 group-hover:rotate-90"
              />
              Add Member
            </button>
          </div>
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
      


      {/* pata nh  */}
<div
  aria-hidden="true"
  className="pointer-events-none absolute inset-0 z-0 motion-reduce:hidden"
>
  {["8%", "30%", "52%", "74%", "92%"].map((left, index) => (
    <motion.span
      key={left}
      style={{ left }}
      initial={{ opacity: 0 }}
      animate={{
        y: [0, -180 - index * 25],
        x: [0, 18, -12, 10],
        rotate: [-15, 20, -10, 25],
        opacity: [0, 0.8, 0.6, 0],
      }}
      transition={{
        duration: 7 + index,
        delay: index * 1.3,
        repeat: Infinity,
        ease: "easeInOut",
      }}
     className="absolute bottom-10 block h-5 w-4 rounded-[2px] rounded-tr-lg bg-[#B8C5A5] shadow-sm"
    >
      <span className="absolute left-1 right-1 top-2 h-px bg-[#607A45]" />
      <span className="absolute left-1 right-1 top-3 h-px bg-[#607A45]" />
    </motion.span>
  ))}
</div>

{/* MOVING FILLED WAVES */}
<div
  aria-hidden="true"
  className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-40 overflow-hidden sm:h-48"
>
  {[
    {
      color: "#7ead5a",
      speed: 18,
      height: "h-2/4",
      from: "0%",
      to: "-50%",
    },
    {
      color: "#678054",
      speed: 13,
      height: "h-1/3",
      from: "-50%",
      to: "0%",
    },
   
  ].map((wave) => (
    <motion.svg
      key={wave.color}
      viewBox="0 0 2880 120"
      preserveAspectRatio="none"
      initial={{ x: wave.from }}
      animate={{ x: wave.to }}
      transition={{
        duration: wave.speed,
        repeat: Infinity,
        ease: "linear",
      }}
      className={`absolute bottom-0 left-0 w-[200%] opacity-70 ${wave.height}`}
    >
      <path
        fill={wave.color}
        d="M0 60 C180 10 540 110 720 60 C900 10 1260 110 1440 60 C1620 10 1980 110 2160 60 C2340 10 2700 110 2880 60 V120 H0 Z"
      />
    </motion.svg>
  ))}
</div>












          {/* Wave */}
         {/* <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 overflow-hidden opacity-80">
  <motion.div
    animate={{ x: ["-3%", "0%", "-3%"] }}
    transition={{
      duration: 10,
      repeat: Infinity,
      ease: "easeInOut",
    }}
    className="absolute -bottom-12 left-[-5%] h-28 w-[110%] rounded-[50%] bg-[#718B50]/55"
  />

  <motion.div
    animate={{ x: ["2%", "-2%", "2%"] }}
    transition={{
      duration: 12,
      repeat: Infinity,
      ease: "easeInOut",
    }}
    className="absolute -bottom-16 left-[-5%] h-32 w-[110%] rounded-[50%] bg-[#496335]/50"
  />
</div> */}
        </motion.section>

        {/* Stats */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="rounded-2xl border border-[#304A28]/10 bg-white/75 p-5 shadow-sm backdrop-blur-xl"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7A837B]">
                  Total Members
                </p>
                <p className="mt-2 text-3xl font-semibold text-[#17221D]">
                  {members.length}
                </p>
              </div>

              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E8EBD9] text-[#496335]">
                <Users size={21} />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16 }}
            className="rounded-2xl border border-[#304A28]/10 bg-white/75 p-5 shadow-sm backdrop-blur-xl"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7A837B]">
                  Active Members
                </p>
                <p className="mt-2 text-3xl font-semibold text-[#17221D]">
                  {activeMembers}
                </p>
              </div>

              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#edf2e8] text-[#607A45]">
                <User size={21} />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.22 }}
            className="rounded-2xl border border-[#304A28]/10 bg-white/75 p-5 shadow-sm backdrop-blur-xl sm:col-span-2 lg:col-span-1"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7A837B]">
                  Showing
                </p>
                <p className="mt-2 text-3xl font-semibold text-[#17221D]">
                  {filteredMembers.length}
                </p>
              </div>

              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#f1eee5] text-[#607A45]">
                <Search size={21} />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Search */}
        <motion.section
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="mt-6 rounded-2xl border border-[#304A28]/10 bg-white/80 p-3 shadow-sm backdrop-blur-xl"
        >
          <div className="relative">
            <Search
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#899187]"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search members by name, email or role..."
              className="w-full rounded-xl border border-transparent bg-[#F5F3EE] py-3.5 pl-11 pr-11 text-sm text-[#17221D] outline-none transition placeholder:text-[#9ba19a] focus:border-[#718B50]/30 focus:bg-white focus:ring-4 focus:ring-[#718B50]/10"
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="absolute right-3 top-1/2 flex -translate-y-1/2 items-center justify-center rounded-full p-1.5 text-[#899187] transition hover:bg-[#E8EBD9] hover:text-[#304A28]"
              >
                <X size={16} />
              </button>
            )}
          </div>
        </motion.section>

        {/* Members */}
        <section className="mt-6">
          {loading ? (
            <div className="flex min-h-[300px] items-center justify-center rounded-[2rem] border border-[#304A28]/10 bg-white/75 shadow-sm backdrop-blur-xl">
              <div className="flex items-center gap-3 text-[#607A45]">
                <Loader2 size={24} className="animate-spin" />
                <span className="text-sm font-medium">
                  Loading members...
                </span>
              </div>
            </div>
          ) : error ? (
            <div className="rounded-[2rem] border border-red-200 bg-red-50 p-8 text-center">
              <p className="font-medium text-red-700">{error}</p>

              <button
                type="button"
                onClick={fetchMembers}
                className="mt-4 rounded-xl bg-[#304A28] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#496335]"
              >
                Try Again
              </button>
            </div>
          ) : filteredMembers.length === 0 ? (
            <div className="rounded-[2rem] border border-[#304A28]/10 bg-white/75 px-6 py-16 text-center shadow-sm backdrop-blur-xl">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E8EBD9] text-[#607A45]">
                <Users size={28} />
              </div>

              <h2 className="mt-5 text-xl font-semibold text-[#17221D]">
                {search ? "No members found" : "No members yet"}
              </h2>

              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#7A837B]">
                {search
                  ? "Try a different name, email address, or role."
                  : "Start building your library community by adding your first member."}
              </p>

              {!search && (
                <button
                  type="button"
                  onClick={() => router.push("/members/add")}
                  className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#304A28] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#496335]"
                >
                  <Plus size={17} />
                  Add First Member
                </button>
              )}
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {filteredMembers.map((member, index) => {
                  const isInactive = member.status === "Inactive";

                  return (
                    <motion.article
                      key={member._id}
                      layout
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{
                        duration: 0.35,
                        delay: Math.min(index * 0.04, 0.2),
                      }}
                      className="group relative overflow-hidden rounded-[1.7rem] border border-[#304A28]/10 bg-white/85 p-5 shadow-[0_12px_35px_rgba(48,74,40,0.06)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_45px_rgba(48,74,40,0.1)]"
                    >
                      <div className="absolute right-0 top-0 h-24 w-24 translate-x-8 -translate-y-8 rounded-full bg-[#E8EBD9]/70 transition-transform duration-500 group-hover:scale-125" />

                      <div className="relative">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex min-w-0 items-center gap-3.5">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#E8EBD9] text-[#496335]">
                              <User size={22} />
                            </div>

                            <div className="min-w-0">
                              <h2 className="truncate text-lg font-semibold text-[#17221D]">
                                {member.name || "Unnamed Member"}
                              </h2>

                              <p className="mt-0.5 text-xs text-[#899187]">
                                {member.role === "admin"
                                  ? "Administrator"
                                  : "Library Member"}
                              </p>
                            </div>
                          </div>

                          <span
                            className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                              isInactive
                                ? "bg-red-50 text-red-600"
                                : "bg-[#edf4e8] text-[#607A45]"
                            }`}
                          >
                            {isInactive ? "Inactive" : "Active"}
                          </span>
                        </div>

                        <div className="mt-5 space-y-3">
                          <div className="flex min-w-0 items-center gap-3 rounded-xl bg-[#F7F6F1] px-3.5 py-3">
                            <Mail
                              size={16}
                              className="shrink-0 text-[#718B50]"
                            />
                            <span className="truncate text-sm text-[#667067]">
                              {member.email || "No email"}
                            </span>
                          </div>

                          <div className="flex items-center gap-3 rounded-xl bg-[#F7F6F1] px-3.5 py-3">
                            <Shield
                              size={16}
                              className="shrink-0 text-[#718B50]"
                            />
                            <span className="text-sm capitalize text-[#667067]">
                              {member.role || "user"}
                            </span>
                          </div>
                        </div>

                        <div className="mt-5 flex gap-2 border-t border-[#304A28]/8 pt-4">
                          <button
                            type="button"
                            onClick={() =>
                              router.push(`/members/edit/${member._id}`)
                            }
                            className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#304A28]/10 bg-white py-2.5 text-sm font-medium text-[#496335] transition hover:bg-[#F3F5ED]"
                          >
                            <Pencil size={15} />
                            Edit
                          </button>

                          <button
                            type="button"
                            onClick={() => setDeleteMember(member)}
                            className="flex items-center justify-center gap-2 rounded-xl border border-red-100 bg-red-50 px-4 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-100"
                          >
                            <Trash2 size={15} />
                            Delete
                          </button>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            </div>
          )}
        </section>
      </div>

      {/* Delete Modal */}
      <AnimatePresence>
        {deleteMember && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#17221D]/45 px-5 backdrop-blur-sm"
            onClick={() => !deleting && setDeleteMember(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 15 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-[1.7rem] border border-white/40 bg-white p-7 shadow-2xl"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-600">
                <AlertTriangle size={27} />
              </div>

              <h2 className="mt-5 text-2xl font-semibold text-[#17221D]">
                Delete member?
              </h2>

              <p className="mt-2 text-sm leading-6 text-[#737b73]">
                Are you sure you want to delete{" "}
                <span className="font-semibold text-[#304A28]">
                  {deleteMember.name || "this member"}
                </span>
                ? This action cannot be undone.
              </p>

              <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  disabled={deleting}
                  onClick={() => setDeleteMember(null)}
                  className="rounded-xl bg-[#F2F3EF] px-5 py-3 text-sm font-semibold text-[#59645B] transition hover:bg-[#e8eae4] disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="button"
                  disabled={deleting}
                  onClick={handleDelete}
                  className="flex items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {deleting ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      Deleting...
                    </>
                  ) : (
                    <>
                      <Trash2 size={16} />
                      Delete Member
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
