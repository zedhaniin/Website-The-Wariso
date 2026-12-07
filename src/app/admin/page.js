import { query } from "@/lib/db";
import AdminDashboardClient from "./AdminDashboardClient";
import "./admin.css";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  let members = [];
  let events = [];
  let gallery = [];

  try {
    members = await query("SELECT * FROM `Member` ORDER BY `id` DESC");
  } catch (e) {
    console.error("TiDB Member fetch failed:", e);
  }

  try {
    events = await query("SELECT * FROM `Event` ORDER BY `date` DESC");
  } catch (e) {
    console.error("TiDB Event fetch failed:", e);
  }

  try {
    gallery = await query("SELECT * FROM `Gallery` ORDER BY `id` DESC");
  } catch (e) {
    console.error("TiDB Gallery fetch failed:", e);
  }

  return (
    <AdminDashboardClient
      initialMembers={members}
      initialEvents={events}
      initialGallery={gallery}
    />
  );
}
