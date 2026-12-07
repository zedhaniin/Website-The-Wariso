import Link from "next/link";
import { addEvent } from "@/app/actions/admin";
import ImageUploadDropzone from "../ImageUploadDropzone";
import "../admin.css";

export default function AdminEventsPage() {
  return (
    <div className="admin-container">
      <div className="admin-header">
        <h1>Tambah Event</h1>
        <p>Jadwal panggung dan dokumentasi terbaru</p>
      </div>

      <div className="admin-form-container">
        <form action={addEvent} className="admin-form glass-panel">
          <div className="form-group">
            <label htmlFor="title">Nama Event</label>
            <input type="text" id="title" name="title" required className="login-input" placeholder="Misal: Pensi SMA 2025" />
          </div>
          
          <div className="form-group">
            <label htmlFor="date">Tanggal</label>
            <input type="date" id="date" name="date" required className="login-input" />
          </div>

          <div className="form-group">
            <label htmlFor="location">Lokasi</label>
            <input type="text" id="location" name="location" required className="login-input" placeholder="Misal: Lapangan Utama" />
          </div>

          <ImageUploadDropzone
            name="photo"
            label="Cover Foto Event"
            folder="the-wariso/events"
          />

          <div className="form-group">
            <label htmlFor="description">Deskripsi Acara</label>
            <textarea id="description" name="description" rows="5" required className="login-input"></textarea>
          </div>

          <button type="submit" className="btn-primary admin-btn">Simpan Event</button>
          
          <div style={{ marginTop: "1rem", textAlign: "center" }}>
            <Link href="/admin" style={{ color: "var(--color-primary)" }}>&larr; Kembali ke Dashboard</Link>
          </div>
        </form>
      </div>
    </div>
  );
}
