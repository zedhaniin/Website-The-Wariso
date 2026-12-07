"use client";

import { useState } from "react";
import Link from "next/link";
import ImageUploadDropzone from "./ImageUploadDropzone";
import { 
  addMember, updateMember, deleteMember, 
  addEvent, updateEvent, deleteEvent, 
  addGalleryPhoto, deleteGalleryPhoto 
} from "@/app/actions/admin";

export default function AdminDashboardClient({ initialMembers = [], initialEvents = [], initialGallery = [] }) {
  const [activeTab, setActiveTab] = useState("overview");
  const [showMemberForm, setShowMemberForm] = useState(false);
  const [editingMember, setEditingMember] = useState(null);

  const [showEventForm, setShowEventForm] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);

  const [showGalleryForm, setShowGalleryForm] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  // Helper to parse member social links
  const getSocials = (linksStr) => {
    try {
      const parsed = typeof linksStr === "string" ? JSON.parse(linksStr) : linksStr;
      return { ig: parsed?.instagram || "", tt: parsed?.tiktok || "" };
    } catch {
      return { ig: "", tt: "" };
    }
  };

  // Helper to parse role (split into primary & secondary if available)
  const getRoles = (roleStr = "") => {
    const parts = roleStr.split("/").map(s => s.trim());
    return { primary: parts[0] || "", secondary: parts[1] || "" };
  };

  return (
    <div className="admin-wrapper">
      {/* Top Header */}
      <div className="admin-top-header">
        <div>
          <h1 className="text-gradient">Admin Dashboard</h1>
          <p>Kelola konten, data member, event, dan galeri The Wariso</p>
        </div>
        <Link href="/" className="btn-secondary" style={{fontSize: "0.85rem", padding: "0.6rem 1.25rem"}}>
          &larr; Lihat Website
        </Link>
      </div>

      {/* Main Layout */}
      <div className="admin-dashboard-layout">
        {/* Sidebar Tabs */}
        <div className="admin-sidebar glass-panel">
          <button 
            className={`admin-tab-btn ${activeTab === "overview" ? "active" : ""}`}
            onClick={() => setActiveTab("overview")}
          >
            📊 Ringkasan
          </button>
          <button 
            className={`admin-tab-btn ${activeTab === "members" ? "active" : ""}`}
            onClick={() => setActiveTab("members")}
          >
            👥 Kelola Members ({initialMembers.length})
          </button>
          <button 
            className={`admin-tab-btn ${activeTab === "events" ? "active" : ""}`}
            onClick={() => setActiveTab("events")}
          >
            📅 Kelola Events ({initialEvents.length})
          </button>
          <button 
            className={`admin-tab-btn ${activeTab === "gallery" ? "active" : ""}`}
            onClick={() => setActiveTab("gallery")}
          >
            🖼️ Kelola Galeri ({initialGallery.length})
          </button>
        </div>

        {/* Content Panel */}
        <div className="admin-content-panel glass-panel">
          
          {/* TAB 1: OVERVIEW */}
          {activeTab === "overview" && (
            <div>
              <div className="panel-header">
                <h2>Ringkasan Konten</h2>
              </div>
              <div className="metrics-grid">
                <div className="metric-card glass-panel">
                  <div className="metric-icon">👥</div>
                  <div className="metric-data">
                    <h3>{initialMembers.length}</h3>
                    <span>Total Members</span>
                  </div>
                </div>
                <div className="metric-card glass-panel">
                  <div className="metric-icon">📅</div>
                  <div className="metric-data">
                    <h3>{initialEvents.length}</h3>
                    <span>Total Events</span>
                  </div>
                </div>
                <div className="metric-card glass-panel">
                  <div className="metric-icon">🖼️</div>
                  <div className="metric-data">
                    <h3>{initialGallery.length}</h3>
                    <span>Foto Galeri</span>
                  </div>
                </div>
              </div>

              <div style={{marginTop: "2rem"}}>
                <h3>Aksi Cepat</h3>
                <div style={{display: "flex", gap: "1rem", marginTop: "1rem", flexWrap: "wrap"}}>
                  <button className="btn-primary" onClick={() => { setActiveTab("members"); setShowMemberForm(true); setEditingMember(null); }}>
                    + Tambah Member
                  </button>
                  <button className="btn-primary" onClick={() => { setActiveTab("events"); setShowEventForm(true); setEditingEvent(null); }}>
                    + Tambah Event
                  </button>
                  <button className="btn-primary" onClick={() => { setActiveTab("gallery"); setShowGalleryForm(true); }}>
                    + Upload Foto
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: MEMBERS */}
          {activeTab === "members" && (
            <div>
              <div className="panel-header">
                <h2>Daftar Member ({initialMembers.length})</h2>
                <button className="btn-primary" onClick={() => { setShowMemberForm(!showMemberForm); setEditingMember(null); }}>
                  {showMemberForm ? "Tutup Form" : "+ Tambah Member Baru"}
                </button>
              </div>

              {/* Form Tambah / Edit Member */}
              {(showMemberForm || editingMember) && (
                <form 
                  action={editingMember ? updateMember : addMember} 
                  className="admin-form glass-panel" 
                  style={{marginBottom: "2rem"}}
                  onSubmit={() => { setShowMemberForm(false); setEditingMember(null); }}
                >
                  <h3>{editingMember ? `Edit Member: ${editingMember.name}` : "Form Tambah Member Baru"}</h3>
                  
                  {editingMember && <input type="hidden" name="id" value={editingMember.id} />}

                  <div className="form-group">
                    <label>Nama Member</label>
                    <input 
                      type="text" 
                      name="name" 
                      required 
                      className="admin-input" 
                      placeholder="Misal: Aziz" 
                      defaultValue={editingMember?.name || ""} 
                    />
                  </div>

                  <div className="form-grid-2">
                    <div className="form-group">
                      <label>Peran / Posisi Utama *</label>
                      <input 
                        type="text" 
                        name="role" 
                        required 
                        className="admin-input" 
                        placeholder="Misal: Vocalist" 
                        defaultValue={getRoles(editingMember?.role).primary} 
                      />
                    </div>
                    <div className="form-group">
                      <label>Peran / Posisi 2 (Opsional)</label>
                      <input 
                        type="text" 
                        name="secondary_role" 
                        className="admin-input" 
                        placeholder="Misal: Guitarist" 
                        defaultValue={getRoles(editingMember?.role).secondary} 
                      />
                    </div>
                  </div>

                  {/* Drag & Drop Photo Uploader */}
                  <ImageUploadDropzone 
                    name="photo"
                    label="Foto Profil Member (Drag & Drop / Pilih File)"
                    folder="the-wariso/members"
                    defaultValue={editingMember?.photo_url || ""}
                    onUploadingChange={setIsUploading}
                  />

                  <div className="form-grid-2">
                    <div className="form-group">
                      <label>Link Instagram (Opsional)</label>
                      <input 
                        type="text" 
                        name="ig" 
                        className="admin-input" 
                        placeholder="https://instagram.com/aziz_wariso atau @aziz_wariso" 
                        defaultValue={getSocials(editingMember?.social_links).ig} 
                      />
                    </div>
                    <div className="form-group">
                      <label>Link TikTok (Opsional)</label>
                      <input 
                        type="text" 
                        name="tt" 
                        className="admin-input" 
                        placeholder="https://tiktok.com/@aziz_wariso" 
                        defaultValue={getSocials(editingMember?.social_links).tt} 
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Bio / Keterangan Singkat</label>
                    <textarea 
                      name="bio" 
                      rows="3" 
                      className="admin-input"
                      defaultValue={editingMember?.bio || ""}
                    ></textarea>
                  </div>

                  <div className="form-actions">
                    <button type="submit" className="btn-primary" disabled={isUploading}>
                      {isUploading ? "Mengunggah foto..." : editingMember ? "Simpan Perubahan" : "Tambah Member"}
                    </button>
                    {editingMember && (
                      <button type="button" className="btn-secondary" onClick={() => setEditingMember(null)}>
                        Batal
                      </button>
                    )}
                  </div>
                </form>
              )}

              <div className="table-responsive">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Foto</th>
                      <th>Nama</th>
                      <th>Peran / Posisi</th>
                      <th>Medsos Ditampilkan</th>
                      <th>Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {initialMembers.length === 0 ? (
                      <tr>
                        <td colSpan="5" style={{textAlign: "center", color: "var(--color-text-body)"}}>
                          Belum ada data member di database. Coba klik + Tambah Member Baru.
                        </td>
                      </tr>
                    ) : (
                      initialMembers.map((m) => {
                        const socials = getSocials(m.social_links);
                        return (
                          <tr key={m.id}>
                            <td>
                              <img src={m.photo_url || "/images/wariso.jpeg"} alt={m.name} className="table-thumb" />
                            </td>
                            <td><strong>{m.name}</strong></td>
                            <td>{m.role}</td>
                            <td>
                              <div style={{display: "flex", gap: "0.4rem"}}>
                                {socials.ig && <span style={{background: "rgba(255,42,84,0.15)", padding: "0.2rem 0.5rem", borderRadius: "4px", fontSize: "0.75rem", color: "#ff4d70"}}>Instagram</span>}
                                {socials.tt && <span style={{background: "rgba(255,255,255,0.1)", padding: "0.2rem 0.5rem", borderRadius: "4px", fontSize: "0.75rem", color: "#fff"}}>TikTok</span>}
                                {!socials.ig && !socials.tt && <span style={{color: "var(--color-text-muted)", fontSize: "0.8rem"}}>-</span>}
                              </div>
                            </td>
                            <td>
                              <div className="action-btns">
                                <button 
                                  type="button" 
                                  className="btn-secondary" 
                                  style={{padding: "0.4rem 0.8rem", fontSize: "0.85rem"}}
                                  onClick={() => { setEditingMember(m); setShowMemberForm(false); }}
                                >
                                  ✏️ Edit
                                </button>
                                <form action={deleteMember}>
                                  <input type="hidden" name="id" value={m.id} />
                                  <button type="submit" className="btn-delete">Hapus</button>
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
            <div>
              <div className="panel-header">
                <h2>Daftar Event ({initialEvents.length})</h2>
                <button className="btn-primary" onClick={() => { setShowEventForm(!showEventForm); setEditingEvent(null); }}>
                  {showEventForm ? "Tutup Form" : "+ Tambah Event Baru"}
                </button>
              </div>

              {/* Form Tambah / Edit Event */}
              {(showEventForm || editingEvent) && (
                <form 
                  action={editingEvent ? updateEvent : addEvent} 
                  className="admin-form glass-panel" 
                  style={{marginBottom: "2rem"}}
                  onSubmit={() => { setShowEventForm(false); setEditingEvent(null); }}
                >
                  <h3>{editingEvent ? `Edit Event: ${editingEvent.title}` : "Form Tambah Event Baru"}</h3>

                  {editingEvent && <input type="hidden" name="id" value={editingEvent.id} />}

                  <div className="form-group">
                    <label>Nama Event</label>
                    <input 
                      type="text" 
                      name="title" 
                      required 
                      className="admin-input" 
                      placeholder="MPP Fest 2025" 
                      defaultValue={editingEvent?.title || ""}
                    />
                  </div>
                  <div className="form-grid-2">
                    <div className="form-group">
                      <label>Tanggal</label>
                      <input 
                        type="date" 
                        name="date" 
                        required 
                        className="admin-input" 
                        defaultValue={editingEvent?.date ? new Date(editingEvent.date).toISOString().split("T")[0] : ""}
                      />
                    </div>
                    <div className="form-group">
                      <label>Lokasi</label>
                      <input 
                        type="text" 
                        name="location" 
                        required 
                        className="admin-input" 
                        placeholder="Panggung Utama SMA" 
                        defaultValue={editingEvent?.location || ""}
                      />
                    </div>
                  </div>

                  {/* Drag & Drop Event Cover Photo */}
                  <ImageUploadDropzone 
                    name="photo"
                    label="Cover Foto Event (Drag & Drop / Pilih File)"
                    folder="the-wariso/events"
                    defaultValue={editingEvent?.cover_photo_url || ""}
                    onUploadingChange={setIsUploading}
                  />

                  <div className="form-group">
                    <label>Deskripsi Event</label>
                    <textarea 
                      name="description" 
                      rows="4" 
                      required 
                      className="admin-input"
                      defaultValue={editingEvent?.description || ""}
                    ></textarea>
                  </div>

                  <div className="form-actions">
                    <button type="submit" className="btn-primary" disabled={isUploading}>
                      {isUploading ? "Mengunggah foto..." : editingEvent ? "Simpan Perubahan" : "Tambah Event"}
                    </button>
                    {editingEvent && (
                      <button type="button" className="btn-secondary" onClick={() => setEditingEvent(null)}>
                        Batal
                      </button>
                    )}
                  </div>
                </form>
              )}

              <div className="table-responsive">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Cover</th>
                      <th>Judul Event</th>
                      <th>Tanggal</th>
                      <th>Lokasi</th>
                      <th>Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {initialEvents.length === 0 ? (
                      <tr>
                        <td colSpan="5" style={{textAlign: "center", color: "var(--color-text-body)"}}>
                          Belum ada data event di database. Coba klik + Tambah Event Baru.
                        </td>
                      </tr>
                    ) : (
                      initialEvents.map((e) => (
                        <tr key={e.id}>
                          <td>
                            <img src={e.cover_photo_url || "/images/mpp_fest.jpeg"} alt={e.title} className="table-thumb" />
                          </td>
                          <td><strong>{e.title}</strong></td>
                          <td>{new Date(e.date).toLocaleDateString("id-ID")}</td>
                          <td>{e.location}</td>
                          <td>
                            <div className="action-btns">
                              <button 
                                type="button" 
                                className="btn-secondary" 
                                style={{padding: "0.4rem 0.8rem", fontSize: "0.85rem"}}
                                onClick={() => { setEditingEvent(e); setShowEventForm(false); }}
                              >
                                ✏️ Edit
                              </button>
                              <form action={deleteEvent}>
                                <input type="hidden" name="id" value={e.id} />
                                <button type="submit" className="btn-delete">Hapus</button>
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
            <div>
              <div className="panel-header">
                <h2>Galeri Foto ({initialGallery.length})</h2>
                <button className="btn-primary" onClick={() => setShowGalleryForm(!showGalleryForm)}>
                  {showGalleryForm ? "Tutup Form" : "+ Upload Foto Baru"}
                </button>
              </div>

              {showGalleryForm && (
                <form action={addGalleryPhoto} className="admin-form glass-panel" style={{marginBottom: "2rem"}}>
                  <h3>Form Tambah Foto Galeri</h3>
                  
                  {/* Drag & Drop Gallery Photo */}
                  <ImageUploadDropzone 
                    name="photo"
                    label="Upload Foto Galeri (Drag & Drop / Pilih File)"
                    folder="the-wariso/gallery"
                    defaultValue=""
                    onUploadingChange={setIsUploading}
                  />

                  <div className="form-group">
                    <label>Caption / Keterangan (Opsional)</label>
                    <input type="text" name="caption" className="admin-input" placeholder="Latihan studio" />
                  </div>
                  <button type="submit" className="btn-primary" disabled={isUploading}>
                    {isUploading ? "Mengunggah foto..." : "Tambahkan ke Galeri"}
                  </button>
                </form>
              )}

              <div className="admin-gallery-grid">
                {initialGallery.length === 0 ? (
                  <p style={{color: "var(--color-text-body)", gridColumn: "1 / -1"}}>
                    Belum ada foto galeri di database. Coba klik + Upload Foto Baru.
                  </p>
                ) : (
                  initialGallery.map((g) => (
                    <div key={g.id} className="admin-gallery-card">
                      <img src={g.photo_url} alt={g.caption || "Gallery"} />
                      <div className="admin-gallery-overlay">
                        <form action={deleteGalleryPhoto}>
                          <input type="hidden" name="id" value={g.id} />
                          <button type="submit" className="btn-delete">Hapus Foto</button>
                        </form>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
