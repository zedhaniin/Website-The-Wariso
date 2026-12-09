"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Images,
  LayoutDashboard,
  LogOut,
  Pencil,
  Plus,
  Trash2,
  UploadCloud,
  Users,
  X,
} from "lucide-react";
import ImageUploadDropzone from "./ImageUploadDropzone";
import EventLineupEditor from "./EventLineupEditor";
import EventDocsUploader from "./EventDocsUploader";
import MemberSocialsEditor from "./MemberSocialsEditor";
import { MagicBentoCard, MagicBentoGrid } from "@/app/components/ui/MagicBento";
import { parseSocialItems } from "@/lib/socials";
import { cn } from "@/lib/utils";
import {
  addMember,
  updateMember,
  deleteMember,
  addEvent,
  updateEvent,
  deleteEvent,
  addGalleryPhoto,
  updateGalleryPhoto,
  deleteGalleryPhoto,
} from "@/app/actions/admin";
import { logout } from "@/app/actions/auth";

const inputClass =
  "w-full rounded-xl border border-white/10 bg-white/[0.05] px-4 py-2.5 text-sm text-white placeholder-zinc-500 backdrop-blur-md outline-none transition focus:border-[#ff2a54]/60 focus:bg-white/[0.08]";

export default function AdminDashboardClient({
  initialMembers = [],
  initialEvents = [],
  initialGallery = [],
}) {
  const [activeTab, setActiveTab] = useState("overview");
  const [showMemberForm, setShowMemberForm] = useState(false);
  const [editingMember, setEditingMember] = useState(null);

  const [showEventForm, setShowEventForm] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);

  const [showGalleryForm, setShowGalleryForm] = useState(false);
  const [editingGalleryId, setEditingGalleryId] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isPending, startTransition] = useTransition();

  const getRoles = (roleStr = "") => {
    const parts = roleStr.split("/").map((s) => s.trim());
    return { primary: parts[0] || "", secondary: parts[1] || "" };
  };

  const handleMemberAction = (formData) => {
    startTransition(async () => {
      if (editingMember) {
        await updateMember(formData);
      } else {
        await addMember(formData);
      }
      setShowMemberForm(false);
      setEditingMember(null);
    });
  };

  const handleEventAction = (formData) => {
    startTransition(async () => {
      if (editingEvent) {
        await updateEvent(formData);
      } else {
        await addEvent(formData);
      }
      setShowEventForm(false);
      setEditingEvent(null);
    });
  };

  const handleGalleryAction = (formData) => {
    startTransition(async () => {
      await addGalleryPhoto(formData);
      setShowGalleryForm(false);
    });
  };

  const handleGalleryCaptionUpdate = (formData) => {
    startTransition(async () => {
      await updateGalleryPhoto(formData);
      setEditingGalleryId(null);
    });
  };

  const navTabs = [
    { id: "overview", label: "Ringkasan", icon: LayoutDashboard },
    {
      id: "members",
      label: "Kelola Members",
      count: initialMembers.length,
      icon: Users,
    },
    {
      id: "events",
      label: "Kelola Events",
      count: initialEvents.length,
      icon: Calendar,
    },
    {
      id: "gallery",
      label: "Kelola Galeri",
      count: initialGallery.length,
      icon: Images,
    },
  ];

  const latestEvent = initialEvents[0];

  return (
    <div className="mx-auto max-w-7xl px-4 pt-6 pb-20 sm:px-5 sm:pt-10 sm:pb-24 md:px-8">
      {/* Top Header */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <span className="section-tag">ADMIN PANEL</span>
          <h1 className="text-gradient mt-1 font-display text-3xl font-extrabold sm:text-4xl">
            Admin Dashboard
          </h1>
          <p className="mt-1 text-sm text-zinc-400">
            Kelola konten member, jadwal panggung, dan galeri foto The Wariso.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/"
            className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2 text-xs font-semibold text-white backdrop-blur-xl transition hover:border-white/30 hover:bg-white/10"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
            Lihat Website
          </Link>

          <form action={logout}>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-4 py-2 text-xs font-semibold text-red-300 backdrop-blur-xl transition hover:border-red-500 hover:bg-red-500 hover:text-white"
            >
              <LogOut className="h-3.5 w-3.5" />
              Keluar
            </button>
          </form>
        </div>
      </div>

      {/* Main Glassmorphic Shell */}
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
        {/* Glassmorphic Sidebar */}
        <aside className="flex w-full gap-2 overflow-x-auto rounded-2xl border border-white/12 bg-white/[0.04] p-2.5 backdrop-blur-2xl lg:sticky lg:top-24 lg:w-64 lg:shrink-0 lg:flex-col">
          {navTabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "flex items-center justify-between gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold whitespace-nowrap transition-all duration-200",
                  active
                    ? "border border-[#ff2a54]/40 bg-[#ff2a54]/15 text-white shadow-[0_0_20px_rgba(255,42,84,0.18)]"
                    : "border border-transparent text-zinc-400 hover:bg-white/[0.06] hover:text-white"
                )}
              >
                <span className="flex items-center gap-2.5">
                  <Icon
                    className={cn(
                      "h-4 w-4 shrink-0",
                      active ? "text-[#ff4d70]" : "text-zinc-400"
                    )}
                  />
                  {tab.label}
                </span>
                {typeof tab.count === "number" && (
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 text-[11px] font-bold",
                      active
                        ? "bg-[#ff2a54] text-white"
                        : "bg-white/10 text-zinc-300"
                    )}
                  >
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </aside>

        {/* Main Content Panel */}
        <div className="min-w-0 flex-1">
          {/* TAB 1: OVERVIEW — MAGIC BENTO */}
          {activeTab === "overview" && (
            <MagicBentoGrid className="grid grid-cols-1 gap-4 md:grid-cols-12">
              {/* Bento Metric 1: Members */}
              <MagicBentoCard
                onClick={() => setActiveTab("members")}
                className="p-6 md:col-span-4"
              >
                <div className="flex items-start justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#ff2a54]/30 bg-[#ff2a54]/15 text-[#ff4d70]">
                    <Users className="h-5 w-5" />
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-zinc-500" />
                </div>
                <div className="mt-6">
                  <p className="text-xs font-semibold tracking-wider text-zinc-400 uppercase">
                    Total Members
                  </p>
                  <p className="mt-1 font-display text-4xl font-extrabold text-white">
                    {initialMembers.length}
                  </p>
                </div>
                <div className="mt-4 flex -space-x-2">
                  {initialMembers.slice(0, 5).map((m) => (
                    <img
                      key={m.id}
                      src={m.photo_url || "/images/wariso.jpeg"}
                      alt={m.name}
                      className="h-7 w-7 rounded-full border-2 border-[#0d0d12] object-cover"
                    />
                  ))}
                </div>
              </MagicBentoCard>

              {/* Bento Metric 2: Events */}
              <MagicBentoCard
                onClick={() => setActiveTab("events")}
                className="p-6 md:col-span-4"
              >
                <div className="flex items-start justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#ff2a54]/30 bg-[#ff2a54]/15 text-[#ff4d70]">
                    <Calendar className="h-5 w-5" />
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-zinc-500" />
                </div>
                <div className="mt-6">
                  <p className="text-xs font-semibold tracking-wider text-zinc-400 uppercase">
                    Total Events
                  </p>
                  <p className="mt-1 font-display text-4xl font-extrabold text-white">
                    {initialEvents.length}
                  </p>
                </div>
                <p className="mt-4 truncate text-xs text-zinc-400">
                  {latestEvent
                    ? `Terbaru: ${latestEvent.title}`
                    : "Belum ada event tercatat"}
                </p>
              </MagicBentoCard>

              {/* Bento Metric 3: Gallery */}
              <MagicBentoCard
                onClick={() => setActiveTab("gallery")}
                className="p-6 md:col-span-4"
              >
                <div className="flex items-start justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#ff2a54]/30 bg-[#ff2a54]/15 text-[#ff4d70]">
                    <Images className="h-5 w-5" />
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-zinc-500" />
                </div>
                <div className="mt-6">
                  <p className="text-xs font-semibold tracking-wider text-zinc-400 uppercase">
                    Foto Galeri
                  </p>
                  <p className="mt-1 font-display text-4xl font-extrabold text-white">
                    {initialGallery.length}
                  </p>
                </div>
                <p className="mt-4 text-xs text-zinc-400">
                  Tersimpan di Cloudinary CDN
                </p>
              </MagicBentoCard>

              {/* Bento Card 4: Quick Actions (Wide 7 cols) */}
              <MagicBentoCard
                enableTilt={false}
                className="p-6 sm:p-7 md:col-span-7"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="section-tag">SHORTCUTS</span>
                    <h2 className="mt-1 font-display text-2xl font-bold text-white">
                      Aksi Cepat
                    </h2>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold text-emerald-300">
                      <CheckCircle2 className="h-3 w-3" /> TiDB Connected
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 text-[11px] font-semibold text-sky-300">
                      <UploadCloud className="h-3 w-3" /> Cloudinary Ready
                    </span>
                  </div>
                </div>

                <p className="mt-2 text-sm text-zinc-400">
                  Tambah atau perbarui konten website secara langsung tanpa menyentuh kode.
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab("members");
                      setShowMemberForm(true);
                      setEditingMember(null);
                    }}
                    className="btn-primary text-sm"
                  >
                    <Plus className="h-4 w-4" />
                    Tambah Member
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab("events");
                      setShowEventForm(true);
                      setEditingEvent(null);
                    }}
                    className="btn-secondary text-sm"
                  >
                    <Plus className="h-4 w-4" />
                    Tambah Event
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab("gallery");
                      setShowGalleryForm(true);
                    }}
                    className="btn-secondary text-sm"
                  >
                    <UploadCloud className="h-4 w-4" />
                    Upload Foto
                  </button>
                </div>
              </MagicBentoCard>

              {/* Bento Card 5: Recent Gallery Mosaic (5 cols) */}
              <MagicBentoCard
                onClick={() => setActiveTab("gallery")}
                className="p-6 md:col-span-5"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <span className="section-tag">PREVIEW</span>
                    <h2 className="mt-1 font-display text-xl font-bold text-white">
                      Galeri Terbaru
                    </h2>
                  </div>
                  <span className="text-xs font-medium text-zinc-400">
                    Lihat semua →
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-4 gap-2">
                  {initialGallery.slice(0, 4).map((g) => (
                    <div
                      key={g.id}
                      className="aspect-square overflow-hidden rounded-xl border border-white/10 bg-black/40"
                    >
                      <img
                        src={g.photo_url}
                        alt={g.caption || "Gallery"}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  ))}
                  {initialGallery.length === 0 && (
                    <p className="col-span-4 py-6 text-center text-xs text-zinc-500">
                      Belum ada foto di galeri.
                    </p>
                  )}
                </div>
              </MagicBentoCard>
            </MagicBentoGrid>
          )}

          {/* TAB 2: MEMBERS */}
          {activeTab === "members" && (
            <div className="space-y-6 rounded-2xl border border-white/12 bg-white/[0.04] p-6 backdrop-blur-2xl sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="font-display text-2xl font-bold text-white">
                    Daftar Member ({initialMembers.length})
                  </h2>
                  <p className="text-xs text-zinc-400">
                    Kelola profil anggota band The Wariso.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setShowMemberForm(!showMemberForm);
                    setEditingMember(null);
                  }}
                  className="btn-primary text-sm"
                >
                  {showMemberForm ? (
                    <>
                      <X className="h-4 w-4" /> Tutup Form
                    </>
                  ) : (
                    <>
                      <Plus className="h-4 w-4" /> Tambah Member Baru
                    </>
                  )}
                </button>
              </div>

              {(showMemberForm || editingMember) && (
                <form
                  action={handleMemberAction}
                  className="space-y-4 rounded-2xl border border-white/12 bg-black/35 p-6 backdrop-blur-xl"
                >
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <h3 className="font-display text-lg font-bold text-white">
                      {editingMember
                        ? `Edit Member: ${editingMember.name}`
                        : "Form Tambah Member Baru"}
                    </h3>
                    <button
                      type="button"
                      onClick={() => {
                        setShowMemberForm(false);
                        setEditingMember(null);
                      }}
                      className="rounded-lg p-1.5 text-zinc-400 hover:bg-white/10 hover:text-white"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  {editingMember && (
                    <input type="hidden" name="id" value={editingMember.id} />
                  )}

                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold tracking-wider text-zinc-300 uppercase">
                      Nama Member
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      className={inputClass}
                      placeholder="Misal: Aziz"
                      defaultValue={editingMember?.name || ""}
                    />
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-1.5">
                      <label className="block text-xs font-semibold tracking-wider text-zinc-300 uppercase">
                        Peran / Posisi Utama *
                      </label>
                      <input
                        type="text"
                        name="role"
                        required
                        className={inputClass}
                        placeholder="Misal: Vocalist"
                        defaultValue={getRoles(editingMember?.role).primary}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="block text-xs font-semibold tracking-wider text-zinc-300 uppercase">
                        Peran / Posisi 2 (Opsional)
                      </label>
                      <input
                        type="text"
                        name="secondary_role"
                        className={inputClass}
                        placeholder="Misal: Guitarist"
                        defaultValue={getRoles(editingMember?.role).secondary}
                      />
                    </div>
                  </div>

                  <ImageUploadDropzone
                    name="photo"
                    label="Foto Profil Member (Drag & Drop / Pilih File)"
                    folder="the-wariso/members"
                    defaultValue={editingMember?.photo_url || ""}
                    onUploadingChange={setIsUploading}
                  />

                  <MemberSocialsEditor
                    name="social_links"
                    defaultValue={editingMember?.social_links || ""}
                  />

                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold tracking-wider text-zinc-300 uppercase">
                      Bio / Keterangan Singkat
                    </label>
                    <textarea
                      name="bio"
                      rows="3"
                      className={inputClass}
                      defaultValue={editingMember?.bio || ""}
                    />
                  </div>

                  <div className="flex flex-wrap gap-3 pt-2">
                    <button
                      type="submit"
                      className="btn-primary text-sm"
                      disabled={isUploading || isPending}
                    >
                      {isUploading
                        ? "Mengunggah foto..."
                        : isPending
                          ? "Menyimpan..."
                          : editingMember
                            ? "Simpan Perubahan"
                            : "Tambah Member"}
                    </button>
                    {editingMember && (
                      <button
                        type="button"
                        className="btn-secondary text-sm"
                        onClick={() => setEditingMember(null)}
                      >
                        Batal
                      </button>
                    )}
                  </div>
                </form>
              )}

              <div className="-mx-2 overflow-x-auto px-2">
                <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-white/10 text-xs font-semibold tracking-wider text-zinc-400 uppercase">
                      <th className="px-4 py-3">Foto</th>
                      <th className="px-4 py-3">Nama</th>
                      <th className="px-4 py-3">Peran</th>
                      <th className="px-4 py-3">Medsos</th>
                      <th className="px-4 py-3 text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.06]">
                    {initialMembers.length === 0 ? (
                      <tr>
                        <td
                          colSpan="5"
                          className="px-4 py-8 text-center text-zinc-400"
                        >
                          Belum ada data member di database. Klik Tambah Member Baru.
                        </td>
                      </tr>
                    ) : (
                      initialMembers.map((m) => {
                        const socialItems = parseSocialItems(m.social_links);
                        return (
                          <tr
                            key={m.id}
                            className="transition hover:bg-white/[0.03]"
                          >
                            <td className="px-4 py-3">
                              <img
                                src={m.photo_url || "/images/wariso.jpeg"}
                                alt={m.name}
                                className="h-12 w-12 rounded-xl border border-white/10 object-cover"
                              />
                            </td>
                            <td className="px-4 py-3 font-semibold text-white">
                              {m.name}
                            </td>
                            <td className="px-4 py-3 text-zinc-300">{m.role}</td>
                            <td className="px-4 py-3">
                              <div className="flex flex-wrap gap-1.5">
                                {socialItems.length > 0 ? (
                                  socialItems.map((s) => (
                                    <span
                                      key={s.key}
                                      className={cn(
                                        "rounded-full px-2.5 py-0.5 text-xs font-medium",
                                        s.key === "instagram"
                                          ? "bg-[#ff2a54]/15 text-[#ff8fa3]"
                                          : "bg-white/10 text-white"
                                      )}
                                    >
                                      {s.label}
                                    </span>
                                  ))
                                ) : (
                                  <span className="text-xs text-zinc-500">-</span>
                                )}
                              </div>
                            </td>
                            <td className="px-4 py-3">
                              <div className="flex justify-end gap-2">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setEditingMember(m);
                                    setShowMemberForm(false);
                                  }}
                                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white transition hover:border-white/30 hover:bg-white/10"
                                >
                                  <Pencil className="h-3.5 w-3.5" />
                                  Edit
                                </button>
                                <form action={deleteMember}>
                                  <input type="hidden" name="id" value={m.id} />
                                  <button
                                    type="submit"
                                    className="inline-flex items-center gap-1.5 rounded-lg border border-red-500/30 bg-red-500/15 px-3 py-1.5 text-xs font-semibold text-red-300 transition hover:bg-red-500 hover:text-white"
                                  >
                                    <Trash2 className="h-3.5 w-3.5" />
                                    Hapus
                                  </button>
                                </form>
                              </div>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: EVENTS */}
          {activeTab === "events" && (
            <div className="space-y-6 rounded-2xl border border-white/12 bg-white/[0.04] p-6 backdrop-blur-2xl sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="font-display text-2xl font-bold text-white">
                    Daftar Event ({initialEvents.length})
                  </h2>
                  <p className="text-xs text-zinc-400">
                    Kelola arsip pentas, tanggal, lokasi, dan dokumentasi acara.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setShowEventForm(!showEventForm);
                    setEditingEvent(null);
                  }}
                  className="btn-primary text-sm"
                >
                  {showEventForm ? (
                    <>
                      <X className="h-4 w-4" /> Tutup Form
                    </>
                  ) : (
                    <>
                      <Plus className="h-4 w-4" /> Tambah Event Baru
                    </>
                  )}
                </button>
              </div>

              {(showEventForm || editingEvent) && (
                <form
                  action={handleEventAction}
                  className="space-y-4 rounded-2xl border border-white/12 bg-black/35 p-6 backdrop-blur-xl"
                >
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <h3 className="font-display text-lg font-bold text-white">
                      {editingEvent
                        ? `Edit Event: ${editingEvent.title}`
                        : "Form Tambah Event Baru"}
                    </h3>
                    <button
                      type="button"
                      onClick={() => {
                        setShowEventForm(false);
                        setEditingEvent(null);
                      }}
                      className="rounded-lg p-1.5 text-zinc-400 hover:bg-white/10 hover:text-white"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  {editingEvent && (
                    <input type="hidden" name="id" value={editingEvent.id} />
                  )}

                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold tracking-wider text-zinc-300 uppercase">
                      Nama Event
                    </label>
                    <input
                      type="text"
                      name="title"
                      required
                      className={inputClass}
                      placeholder="MPP Fest 2025"
                      defaultValue={editingEvent?.title || ""}
                    />
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-1.5">
                      <label className="block text-xs font-semibold tracking-wider text-zinc-300 uppercase">
                        Tanggal
                      </label>
                      <input
                        type="date"
                        name="date"
                        required
                        className={inputClass}
                        defaultValue={
                          editingEvent?.date
                            ? new Date(editingEvent.date)
                              .toISOString()
                              .split("T")[0]
                            : ""
                        }
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="block text-xs font-semibold tracking-wider text-zinc-300 uppercase">
                        Lokasi
                      </label>
                      <input
                        type="text"
                        name="location"
                        required
                        className={inputClass}
                        placeholder="Panggung Utama SMA"
                        defaultValue={editingEvent?.location || ""}
                      />
                    </div>
                  </div>

                  <ImageUploadDropzone
                    name="photo"
                    label="Cover Foto Event (Drag & Drop / Pilih File)"
                    folder="the-wariso/events"
                    defaultValue={editingEvent?.cover_photo_url || ""}
                    onUploadingChange={setIsUploading}
                  />

                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold tracking-wider text-zinc-300 uppercase">
                      Deskripsi Event
                    </label>
                    <textarea
                      name="description"
                      rows="4"
                      required
                      className={inputClass}
                      defaultValue={editingEvent?.description || ""}
                    />
                  </div>

                  <EventLineupEditor
                    name="lineup"
                    defaultValue={editingEvent?.lineup || ""}
                    availableMembers={initialMembers}
                    onUploadingChange={setIsUploading}
                  />

                  <EventDocsUploader
                    name="documentation"
                    defaultValue={editingEvent?.documentation || ""}
                    onUploadingChange={setIsUploading}
                  />

                  <div className="flex flex-wrap gap-3 pt-2">
                    <button
                      type="submit"
                      className="btn-primary text-sm"
                      disabled={isUploading || isPending}
                    >
                      {isUploading
                        ? "Mengunggah foto..."
                        : isPending
                          ? "Menyimpan..."
                          : editingEvent
                            ? "Simpan Perubahan"
                            : "Tambah Event"}
                    </button>
                    {editingEvent && (
                      <button
                        type="button"
                        className="btn-secondary text-sm"
                        onClick={() => setEditingEvent(null)}
                      >
                        Batal
                      </button>
                    )}
                  </div>
                </form>
              )}

              <div className="-mx-2 overflow-x-auto px-2">
                <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-white/10 text-xs font-semibold tracking-wider text-zinc-400 uppercase">
                      <th className="px-4 py-3">Cover</th>
                      <th className="px-4 py-3">Judul Event</th>
                      <th className="px-4 py-3">Tanggal</th>
                      <th className="px-4 py-3">Lokasi</th>
                      <th className="px-4 py-3 text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.06]">
                    {initialEvents.length === 0 ? (
                      <tr>
                        <td
                          colSpan="5"
                          className="px-4 py-8 text-center text-zinc-400"
                        >
                          Belum ada data event di database. Klik Tambah Event Baru.
                        </td>
                      </tr>
                    ) : (
                      initialEvents.map((e) => (
                        <tr
                          key={e.id}
                          className="transition hover:bg-white/[0.03]"
                        >
                          <td className="px-4 py-3">
                            <img
                              src={e.cover_photo_url || "/images/mpp_fest.jpeg"}
                              alt={e.title}
                              className="h-12 w-16 rounded-xl border border-white/10 object-cover"
                            />
                          </td>
                          <td className="px-4 py-3 font-semibold text-white">
                            {e.title}
                          </td>
                          <td className="px-4 py-3 text-zinc-300">
                            {new Date(e.date).toLocaleDateString("id-ID")}
                          </td>
                          <td className="px-4 py-3 text-zinc-400">
                            {e.location}
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex justify-end gap-2">
                              <button
                                type="button"
                                onClick={() => {
                                  setEditingEvent(e);
                                  setShowEventForm(false);
                                }}
                                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white transition hover:border-white/30 hover:bg-white/10"
                              >
                                <Pencil className="h-3.5 w-3.5" />
                                Edit
                              </button>
                              <form action={deleteEvent}>
                                <input type="hidden" name="id" value={e.id} />
                                <button
                                  type="submit"
                                  className="inline-flex items-center gap-1.5 rounded-lg border border-red-500/30 bg-red-500/15 px-3 py-1.5 text-xs font-semibold text-red-300 transition hover:bg-red-500 hover:text-white"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                  Hapus
                                </button>
                              </form>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 4: GALLERY */}
          {activeTab === "gallery" && (
            <div className="space-y-6 rounded-2xl border border-white/12 bg-white/[0.04] p-6 backdrop-blur-2xl sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="font-display text-2xl font-bold text-white">
                    Galeri Foto ({initialGallery.length})
                  </h2>
                  <p className="text-xs text-zinc-400">
                    Upload foto ke Cloudinary dan tampilkan langsung di halaman Gallery.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowGalleryForm(!showGalleryForm)}
                  className="btn-primary text-sm"
                >
                  {showGalleryForm ? (
                    <>
                      <X className="h-4 w-4" /> Tutup Form
                    </>
                  ) : (
                    <>
                      <UploadCloud className="h-4 w-4" /> Upload Foto Baru
                    </>
                  )}
                </button>
              </div>

              {showGalleryForm && (
                <form
                  action={handleGalleryAction}
                  className="space-y-4 rounded-2xl border border-white/12 bg-black/35 p-6 backdrop-blur-xl"
                >
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <h3 className="font-display text-lg font-bold text-white">
                      Form Tambah Foto Galeri
                    </h3>
                    <button
                      type="button"
                      onClick={() => setShowGalleryForm(false)}
                      className="rounded-lg p-1.5 text-zinc-400 hover:bg-white/10 hover:text-white"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <ImageUploadDropzone
                    name="photo"
                    label="Upload Foto Galeri (Drag & Drop / Pilih File)"
                    folder="the-wariso/gallery"
                    defaultValue=""
                    onUploadingChange={setIsUploading}
                  />

                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold tracking-wider text-zinc-300 uppercase">
                      Caption / Keterangan (Opsional)
                    </label>
                    <input
                      type="text"
                      name="caption"
                      className={inputClass}
                      placeholder="Latihan studio"
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-primary text-sm"
                    disabled={isUploading || isPending}
                  >
                    {isUploading
                      ? "Mengunggah foto..."
                      : isPending
                        ? "Menyimpan..."
                        : "Tambahkan ke Galeri"}
                  </button>
                </form>
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {initialGallery.length === 0 ? (
                  <p className="col-span-full py-8 text-center text-sm text-zinc-400">
                    Belum ada foto galeri di database. Klik Upload Foto Baru.
                  </p>
                ) : (
                  initialGallery.map((g) => {
                    const isEditing = editingGalleryId === g.id;
                    return (
                      <div
                        key={g.id}
                        className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-black/40"
                      >
                        <div className="relative aspect-[4/3] overflow-hidden">
                          <img
                            src={g.photo_url}
                            alt={g.caption || "Gallery"}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>

                        <div className="flex flex-1 flex-col justify-between gap-3 p-3.5">
                          {isEditing ? (
                            <form
                              action={handleGalleryCaptionUpdate}
                              className="space-y-2"
                            >
                              <input type="hidden" name="id" value={g.id} />
                              <input
                                type="text"
                                name="caption"
                                defaultValue={g.caption || ""}
                                placeholder="Masukkan caption foto..."
                                autoFocus
                                className="w-full rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-white placeholder-zinc-500 outline-none focus:border-[#ff2a54]/60"
                              />
                              <div className="flex gap-2">
                                <button
                                  type="submit"
                                  disabled={isPending}
                                  className="flex-1 rounded-lg bg-[#ff2a54] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#ff4d70]"
                                >
                                  {isPending ? "Menyimpan..." : "Simpan"}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setEditingGalleryId(null)}
                                  className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-zinc-300 hover:bg-white/10"
                                >
                                  Batal
                                </button>
                              </div>
                            </form>
                          ) : (
                            <>
                              <p
                                className={cn(
                                  "line-clamp-2 text-xs font-medium",
                                  g.caption ? "text-zinc-200" : "italic text-zinc-500"
                                )}
                              >
                                {g.caption || "Tanpa caption"}
                              </p>

                              <div className="flex items-center gap-2 border-t border-white/[0.08] pt-2.5">
                                <button
                                  type="button"
                                  onClick={() => setEditingGalleryId(g.id)}
                                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white transition hover:border-white/30 hover:bg-white/10"
                                >
                                  <Pencil className="h-3 w-3" />
                                  {g.caption ? "Edit Caption" : "Tambah Caption"}
                                </button>
                                <form action={deleteGalleryPhoto}>
                                  <input type="hidden" name="id" value={g.id} />
                                  <button
                                    type="submit"
                                    title="Hapus Foto"
                                    className="inline-flex items-center justify-center rounded-lg border border-red-500/30 bg-red-500/15 p-1.5 text-red-300 transition hover:bg-red-500 hover:text-white"
                                  >
                                    <Trash2 className="h-3.5 w-3.5" />
                                  </button>
                                </form>
                              </div>
                            </>
                          )}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
