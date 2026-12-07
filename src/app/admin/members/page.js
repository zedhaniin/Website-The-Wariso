import Link from "next/link";
import { addMember } from "@/app/actions/admin";
import ImageUploadDropzone from "../ImageUploadDropzone";
import "../admin.css";

export default function AdminMembersPage() {
  return (
    <div className="admin-container">
      <div className="admin-header">
        <h1>Tambah Member</h1>
        <p>Tambahkan formasi baru untuk The Wariso</p>
      </div>

      <div className="admin-form-container">
        <form action={addMember} className="admin-form glass-panel">
          <div className="form-group">
            <label htmlFor="name">Nama Member</label>
            <input type="text" id="name" name="name" required className="login-input" />
          </div>
          
          <div className="form-group">
            <label htmlFor="role">Peran / Posisi</label>
            <input type="text" id="role" name="role" required className="login-input" placeholder="Misal: Vocalist, Drummer" />
          </div>

          <ImageUploadDropzone
            name="photo"
            label="Foto Profil Member"
            folder="the-wariso/members"
          />

          <div className="form-group">
            <label htmlFor="ig">Link Instagram</label>
            <input type="url" id="ig" name="ig" className="login-input" placeholder="https://instagram.com/..." />
          </div>

          <div className="form-group">
            <label htmlFor="bio">Deskripsi / Bio</label>
            <textarea id="bio" name="bio" rows="4" className="login-input"></textarea>
          </div>

          <button type="submit" className="btn-primary admin-btn">Simpan Member</button>
          
          <div style={{ marginTop: "1rem", textAlign: "center" }}>
            <Link href="/admin" style={{ color: "var(--color-primary)" }}>&larr; Kembali ke Dashboard</Link>
          </div>
        </form>
      </div>
    </div>
  );
}
