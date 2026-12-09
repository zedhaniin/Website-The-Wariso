"use server";

import { execute } from "@/lib/db";
import { uploadImageToCloudinary } from "@/lib/cloudinary";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";

async function assertAdminSession() {
  const cookieStore = await cookies();
  const session = cookieStore.get("admin_session");
  if (!session || session.value !== "true") {
    throw new Error("Unauthorized");
  }
}

export async function addMember(formData) {
  await assertAdminSession();

  const name = formData.get("name");
  const role = formData.get("role");
  const secondary_role = formData.get("secondary_role");
  const rawPhoto = formData.get("photo");
  const rawSocialLinks = formData.get("social_links");
  const ig = formData.get("ig");
  const tt = formData.get("tt");
  const bio = formData.get("bio") || null;

  const photo_url = await uploadImageToCloudinary(rawPhoto, "the-wariso/members");
  const fullRole = secondary_role ? `${role} / ${secondary_role}` : role;
  let social_links = JSON.stringify({ instagram: ig || "", tiktok: tt || "" });
  if (rawSocialLinks) {
    try {
      const parsed = JSON.parse(rawSocialLinks);
      if (parsed && typeof parsed === "object") {
        social_links = JSON.stringify(parsed);
      }
    } catch { }
  }

  await execute(
    "INSERT INTO `Member` (`name`, `role`, `photo_url`, `social_links`, `bio`, `createdAt`, `updatedAt`) VALUES (?, ?, ?, ?, ?, NOW(3), NOW(3))",
    [name, fullRole, photo_url || "", social_links, bio]
  );

  revalidatePath("/");
  revalidatePath("/members");
  revalidatePath("/admin");
}

export async function updateMember(formData) {
  await assertAdminSession();

  const id = parseInt(formData.get("id"), 10);
  if (!id) return;

  const name = formData.get("name");
  const role = formData.get("role");
  const secondary_role = formData.get("secondary_role");
  const rawPhoto = formData.get("photo");
  const rawSocialLinks = formData.get("social_links");
  const ig = formData.get("ig");
  const tt = formData.get("tt");
  const bio = formData.get("bio") || null;

  const photo_url = await uploadImageToCloudinary(rawPhoto, "the-wariso/members");
  const fullRole = secondary_role ? `${role} / ${secondary_role}` : role;
  let social_links = JSON.stringify({ instagram: ig || "", tiktok: tt || "" });
  if (rawSocialLinks) {
    try {
      const parsed = JSON.parse(rawSocialLinks);
      if (parsed && typeof parsed === "object") {
        social_links = JSON.stringify(parsed);
      }
    } catch { }
  }

  await execute(
    "UPDATE `Member` SET `name` = ?, `role` = ?, `photo_url` = ?, `social_links` = ?, `bio` = ?, `updatedAt` = NOW(3) WHERE `id` = ?",
    [name, fullRole, photo_url || "", social_links, bio, id]
  );

  revalidatePath("/");
  revalidatePath("/members");
  revalidatePath(`/members/${id}`);
  revalidatePath("/admin");
}

export async function deleteMember(formData) {
  await assertAdminSession();

  const id = parseInt(formData.get("id"), 10);
  if (!id) return;

  await execute("DELETE FROM `Member` WHERE `id` = ?", [id]);

  revalidatePath("/");
  revalidatePath("/members");
  revalidatePath(`/members/${id}`);
  revalidatePath("/admin");
}

async function sanitizeLineupJson(rawLineup) {
  if (!rawLineup) return null;
  try {
    const parsed = JSON.parse(rawLineup);
    if (!Array.isArray(parsed)) return null;
    const cleaned = [];
    for (const item of parsed) {
      const name = String(item?.name || "").trim();
      const role = String(item?.role || "").trim();
      if (!name) continue;
      const photo_url = await uploadImageToCloudinary(
        item?.photo_url || "/images/wariso.jpeg",
        "the-wariso/events"
      );
      cleaned.push({
        ...(item?.id ? { id: item.id } : {}),
        name,
        role: role || "Member",
        photo_url: photo_url || "/images/wariso.jpeg",
      });
    }
    return cleaned.length > 0 ? JSON.stringify(cleaned) : null;
  } catch {
    return null;
  }
}

async function sanitizeDocsJson(rawDocs) {
  if (!rawDocs) return null;
  try {
    const parsed = JSON.parse(rawDocs);
    if (!Array.isArray(parsed)) return null;
    const cleaned = [];
    for (const url of parsed) {
      const val = String(url || "").trim();
      if (!val) continue;
      const uploaded = await uploadImageToCloudinary(val, "the-wariso/events");
      if (uploaded) cleaned.push(uploaded);
    }
    return cleaned.length > 0 ? JSON.stringify(cleaned) : null;
  } catch {
    return null;
  }
}

export async function addEvent(formData) {
  await assertAdminSession();

  const title = formData.get("title");
  const rawDate = new Date(formData.get("date"));
  const date = Number.isNaN(rawDate.getTime()) ? new Date() : rawDate;
  const location = formData.get("location");
  const rawPhoto = formData.get("photo");
  const description = formData.get("description");
  const lineup = await sanitizeLineupJson(formData.get("lineup"));
  const documentation = await sanitizeDocsJson(formData.get("documentation"));

  const cover_photo_url = await uploadImageToCloudinary(rawPhoto, "the-wariso/events");

  await execute(
    "INSERT INTO `Event` (`title`, `date`, `location`, `cover_photo_url`, `lineup`, `documentation`, `description`, `createdAt`, `updatedAt`) VALUES (?, ?, ?, ?, ?, ?, ?, NOW(3), NOW(3))",
    [title, date, location, cover_photo_url || "", lineup, documentation, description]
  );

  revalidatePath("/events");
  revalidatePath("/admin");
}

export async function updateEvent(formData) {
  await assertAdminSession();

  const id = parseInt(formData.get("id"), 10);
  if (!id) return;

  const title = formData.get("title");
  const rawDate = new Date(formData.get("date"));
  const date = Number.isNaN(rawDate.getTime()) ? new Date() : rawDate;
  const location = formData.get("location");
  const rawPhoto = formData.get("photo");
  const description = formData.get("description");
  const lineup = await sanitizeLineupJson(formData.get("lineup"));
  const documentation = await sanitizeDocsJson(formData.get("documentation"));

  const cover_photo_url = await uploadImageToCloudinary(rawPhoto, "the-wariso/events");

  await execute(
    "UPDATE `Event` SET `title` = ?, `date` = ?, `location` = ?, `cover_photo_url` = ?, `lineup` = ?, `documentation` = ?, `description` = ?, `updatedAt` = NOW(3) WHERE `id` = ?",
    [title, date, location, cover_photo_url || "", lineup, documentation, description, id]
  );

  revalidatePath("/events");
  revalidatePath(`/events/${id}`);
  revalidatePath("/admin");
}

export async function deleteEvent(formData) {
  await assertAdminSession();

  const id = parseInt(formData.get("id"), 10);
  if (!id) return;

  await execute("DELETE FROM `Event` WHERE `id` = ?", [id]);

  revalidatePath("/events");
  revalidatePath(`/events/${id}`);
  revalidatePath("/admin");
}

export async function addGalleryPhoto(formData) {
  await assertAdminSession();

  const rawPhoto = formData.get("photo");
  const caption = formData.get("caption") || null;

  const photo_url = await uploadImageToCloudinary(rawPhoto, "the-wariso/gallery");

  await execute(
    "INSERT INTO `Gallery` (`photo_url`, `caption`, `createdAt`) VALUES (?, ?, NOW(3))",
    [photo_url || "", caption]
  );

  revalidatePath("/gallery");
  revalidatePath("/admin");
}

export async function updateGalleryPhoto(formData) {
  await assertAdminSession();

  const id = parseInt(formData.get("id"), 10);
  if (!id) return;

  const caption = formData.get("caption")?.toString().trim() || null;

  await execute("UPDATE `Gallery` SET `caption` = ? WHERE `id` = ?", [caption, id]);

  revalidatePath("/gallery");
  revalidatePath("/admin");
}

export async function deleteGalleryPhoto(formData) {
  await assertAdminSession();

  const id = parseInt(formData.get("id"), 10);
  if (!id) return;

  await execute("DELETE FROM `Gallery` WHERE `id` = ?", [id]);

  revalidatePath("/gallery");
  revalidatePath("/admin");
}
