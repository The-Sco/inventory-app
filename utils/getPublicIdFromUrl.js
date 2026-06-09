function getPublicIdFromUrl(url) {
  try {
    const marker = "/image/upload/";
    const markerIndex = url.indexOf(marker);

    if (markerIndex === -1) return null;

    let remainPath = url.substring(markerIndex + marker.length);

    const parts = remainPath.split("/");

    const cleanParts = parts.filter((part) => {
      if (/^(w|h|c|g|f|q|dpr)_/.test(part)) return false;
      if (/^v\d+$/.test(part)) return false;
      return true;
    });

    const publicIdWithExtension = cleanParts.join("/");

    const publicId = publicIdWithExtension.replace(/\.[^/.]+$/, "");

    return publicId;
  } catch (error) {
    console.error("Error parsing Cloudinary URL:", error);
    return null;
  }
}

module.exports = getPublicIdFromUrl;
