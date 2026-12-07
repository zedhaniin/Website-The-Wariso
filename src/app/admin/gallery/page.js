import Link from "next/link";
import { addGalleryPhoto } from "@/app/actions/admin";
import ImageUploadDropzone from "../ImageUploadDropzone";
import "../admin.css";

export default function AdminGalleryPage() {
  return (
    <div className="admin-container">
      <div className="admin-header">
        <h1>Tambah Foto Gallery</h1>
        <p>Unggah momen terbaru The Wariso</p>
      </div>

      <div className="admin-form-container">
        <form action={addGalleryPhoto} className="admin-form glass-panel">
          <ImageUploadDropzone
            name="photo"
            label="Foto Galeri"
            folder="the-wariso/gallery"
          />
          
          <div className="form-group">
            <label htmlFor="caption">Caption Foto (Opsional)</label>
            <input type="text" id="caption" name="caption" className="login-input" placeholder="Misal: Latihan perdana di studio baru" />
          </div>

          <button type="submit" className="btn-primary admin-btn">Tambahkan ke Galeri</button>
          
          <div style={{ marginTop: "1rem", textAlign: "center" }}>
            <Link href="/admin" style={{ color: "var(--color-primary)" }}>&larr; Kembali ke Dashboard</Link>
          </div>
        </form>
      </div>
    </div>
  );
}
