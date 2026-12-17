export function optimizeImageUrl(url, width = 1200) {
  if (!url || typeof url !== "string") return url;

  if (
    url.includes("res.cloudinary.com/") &&
    url.includes("/image/upload/") &&
    !url.includes("/image/upload/f_auto")
  ) {
    return url.replace(
      "/image/upload/",
      `/image/upload/f_auto,q_auto,w_${width},c_limit/`
    );
  }

  return url;
}
