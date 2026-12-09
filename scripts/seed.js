const path = require("path");
const fs = require("fs");
const mysql = require("mysql2/promise");
const { v2: cloudinary } = require("cloudinary");

for (const envFile of [".env.local", ".env"]) {
  try {
    if (typeof process.loadEnvFile === "function") {
      process.loadEnvFile(path.resolve(__dirname, "..", envFile));
    }
  } catch {
    // Ignore missing env file
  }
}

const hasCloudinary = Boolean(
  process.env.CLOUDINARY_CLOUD_NAME &&
  process.env.CLOUDINARY_API_KEY &&
  process.env.CLOUDINARY_API_SECRET
);

if (hasCloudinary) {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  });
}

const uploadedCache = new Map();

async function resolveImageUrl(localRelPath) {
  if (!hasCloudinary) return localRelPath;
  if (uploadedCache.has(localRelPath)) return uploadedCache.get(localRelPath);

  const absPath = path.resolve(__dirname, "../public", localRelPath.replace(/^\//, ""));
  if (!fs.existsSync(absPath)) {
    return localRelPath;
  }

  const baseName = path.basename(localRelPath, path.extname(localRelPath));
  const result = await cloudinary.uploader.upload(absPath, {
    folder: "the-wariso/seed",
    public_id: baseName,
    overwrite: false,
    unique_filename: false,
    resource_type: "image",
  });

  uploadedCache.set(localRelPath, result.secure_url);
  return result.secure_url;
}

async function main() {
  const dbName = process.env.TIDB_DATABASE || "the-wariso";

  const conn = await mysql.createConnection({
    host: process.env.TIDB_HOST,
    port: Number(process.env.TIDB_PORT || 4000),
    user: process.env.TIDB_USER,
    password: process.env.TIDB_PASSWORD,
    ssl: { minVersion: "TLSv1.2", rejectUnauthorized: true },
  });

  try {
    await conn.query(`CREATE DATABASE IF NOT EXISTS \`${dbName}\``);
    await conn.query(`USE \`${dbName}\``);

    await conn.query(`
      CREATE TABLE IF NOT EXISTS \`Member\` (
        \`id\` INT NOT NULL AUTO_INCREMENT,
        \`name\` VARCHAR(255) NOT NULL,
        \`role\` VARCHAR(255) NOT NULL,
        \`photo_url\` TEXT NOT NULL,
        \`social_links\` TEXT NOT NULL,
        \`bio\` TEXT NULL,
        \`createdAt\` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
        \`updatedAt\` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
        PRIMARY KEY (\`id\`)
      )
    `);

    await conn.query(`
      CREATE TABLE IF NOT EXISTS \`Event\` (
        \`id\` INT NOT NULL AUTO_INCREMENT,
        \`title\` VARCHAR(255) NOT NULL,
        \`date\` DATETIME(3) NOT NULL,
        \`location\` VARCHAR(255) NOT NULL,
        \`description\` TEXT NOT NULL,
        \`cover_photo_url\` TEXT NOT NULL,
        \`lineup\` TEXT NULL,
        \`documentation\` TEXT NULL,
        \`createdAt\` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
        \`updatedAt\` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
        PRIMARY KEY (\`id\`)
      )
    `);

    await conn.query(`
      CREATE TABLE IF NOT EXISTS \`Gallery\` (
        \`id\` INT NOT NULL AUTO_INCREMENT,
        \`photo_url\` TEXT NOT NULL,
        \`caption\` TEXT NULL,
        \`createdAt\` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
        PRIMARY KEY (\`id\`)
      )
    `);

    await conn.query("DELETE FROM `Gallery`");
    await conn.query("DELETE FROM `Event`");
    await conn.query("DELETE FROM `Member`");
    await conn.query("ALTER TABLE `Member` AUTO_INCREMENT = 1");
    await conn.query("ALTER TABLE `Event` AUTO_INCREMENT = 1");
    await conn.query("ALTER TABLE `Gallery` AUTO_INCREMENT = 1");

    const membersData = [
      {
        name: "Aziz",
        role: "Vocalist",
        localPhoto: "/images/aziz.jpeg",
        social_links: JSON.stringify({ instagram: "@aziz_wariso", tiktok: "@aziz_wariso" }),
        bio: "Vokalis utama The Wariso dengan karakter suara khas dan energi panggung yang luar biasa.",
      },
      {
        name: "Fahri",
        role: "Guitarist",
        localPhoto: "/images/fahri.jpeg",
        social_links: JSON.stringify({ instagram: "@fahri_wariso", tiktok: "@fahri_wariso" }),
        bio: "Gitaris handal penentu riff-riff melodi ikonik The Wariso.",
      },
      {
        name: "Galang",
        role: "Drummer",
        localPhoto: "/images/galang.jpeg",
        social_links: JSON.stringify({ instagram: "@galang_wariso", tiktok: "@galang_wariso" }),
        bio: "Mesin ketukan utama The Wariso. Dengan tempo presisi dan teknik bertabuh yang bertenaga.",
      },
      {
        name: "Haniin",
        role: "Keyboardist",
        localPhoto: "/images/haniin.jpeg",
        social_links: JSON.stringify({ instagram: "@haniin_wariso", tiktok: "@haniin_wariso" }),
        bio: "Pemain synthesizer dan piano yang memberikan sentuhan harmoni indah dan atmosfer megah.",
      },
      {
        name: "Lail",
        role: "Bassist",
        localPhoto: "/images/lail.jpeg",
        social_links: JSON.stringify({ instagram: "@lail_wariso", tiktok: "@lail_wariso" }),
        bio: "Pemain bass yang menjaga groove ritme band tetap solid. Sosok tenang namun penuh kejutan.",
      },
    ];

    const defaultLineup = [];
    for (const m of membersData) {
      const photo_url = await resolveImageUrl(m.localPhoto);
      const [res] = await conn.execute(
        "INSERT INTO `Member` (`name`, `role`, `photo_url`, `social_links`, `bio`, `createdAt`, `updatedAt`) VALUES (?, ?, ?, ?, ?, NOW(3), NOW(3))",
        [m.name, m.role, photo_url, m.social_links, m.bio]
      );
      defaultLineup.push({ id: res.insertId, name: m.name, role: m.role, photo_url });
    }

    const eventsData = [
      {
        id: 1,
        title: "Simphony Pentas Seni",
        date: new Date("2024-12-19"),
        location: "AUDITORIUM SERBAGUNA",
        description: "Pertunjukan malam penutup pentas seni tahunan dengan lagu-lagu aransemen spesial.",
        localPhoto: "/images/simphony.jpeg",
        localDocs: ["/images/simphony.jpeg", "/images/simphony-2.jpeg", "/images/rehearsal.jpeg", "/images/wariso.jpeg"],
      },
      {
        id: 2,
        title: "MPP Fest 2024",
        date: new Date("2025-01-17"),
        location: "PANGGUNG UTAMA SMA",
        description: "Penampilan panggung penuh energi yang membakar antusiasme penonton di puncak festival sekolah.",
        localPhoto: "/images/mpp_fest.jpeg",
        localDocs: ["/images/mpp_fest.jpeg", "/images/rehearsal.jpeg", "/images/simphony.jpeg", "/images/wariso.jpeg"],
      },
      {
        id: 3,
        title: "SAF 2025 (Student Act Festival)",
        date: new Date("2025-08-15"),
        location: "SMK Negeri 1 Purwokerto",
        description: "Membawa nama The Wariso di festival seni antar sekolah terbesar awal tahun.",
        localPhoto: "/images/saf-2025.jpg",
        localDocs: ["/images/saf-2025.jpg", "/images/simphony-2.jpeg", "/images/haniin-2.jpeg", "/images/lail-2.jpeg"],
      },
    ];

    for (const e of eventsData) {
      const cover_photo_url = await resolveImageUrl(e.localPhoto);
      const docUrls = [];
      for (const d of e.localDocs) docUrls.push(await resolveImageUrl(d));
      await conn.execute(
        "INSERT INTO `Event` (`id`, `title`, `date`, `location`, `description`, `cover_photo_url`, `lineup`, `documentation`, `createdAt`, `updatedAt`) VALUES (?, ?, ?, ?, ?, ?, ?, ?, NOW(3), NOW(3))",
        [e.id, e.title, e.date, e.location, e.description, cover_photo_url, JSON.stringify(defaultLineup), JSON.stringify(docUrls)]
      );
    }

    const galleryData = [
      { localPhoto: "/images/wariso.jpeg", caption: "The Wariso Full Formasi" },
      { localPhoto: "/images/haniin.jpeg", caption: "Haniin in Action" },
      { localPhoto: "/images/aziz.jpeg", caption: "Aziz Vocalist" },
      { localPhoto: "/images/fahri.jpeg", caption: "Fahri Solo Guitar" },
      { localPhoto: "/images/galang.jpeg", caption: "Galang Drummer" },
      { localPhoto: "/images/lail.jpeg", caption: "Lail Bassist" },
      { localPhoto: "/images/mpp_fest.jpeg", caption: "Panggung MPP Fest" },
      { localPhoto: "/images/rehearsal.jpeg", caption: "Latihan Studio" },
      { localPhoto: "/images/simphony.jpeg", caption: "Pensi Simphony" },
      { localPhoto: "/images/saf-2025.jpg", caption: "Student Art Fest 2025" },
    ];

    for (const g of galleryData) {
      const photo_url = await resolveImageUrl(g.localPhoto);
      await conn.execute(
        "INSERT INTO `Gallery` (`photo_url`, `caption`, `createdAt`) VALUES (?, ?, NOW(3))",
        [photo_url, g.caption]
      );
    }

    console.log(`Seeding TiDB (${dbName}) completed! Resolved ${uploadedCache.size} images.`);
  } finally {
    await conn.end();
  }
}

main().catch((err) => {
  console.error("Seed error:", err);
  process.exit(1);
});
