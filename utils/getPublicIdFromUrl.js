const defaultImages = [
  "91ib9c9lKRL._AC_UF894_1000_QL80__fhfgpn",
  "il_570xN.7137248634_aelp_azgyui",
  "original_kgp6on",
  "images_ez2xdf",
  "images1_rnq5tu",
  "placeholder_t7mblf",
];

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
    if (defaultImages.includes(publicId)) {
      return null;
    }
    return publicId;
  } catch (error) {
    console.error("Error parsing Cloudinary URL:", error);
    return null;
  }
}

module.exports = getPublicIdFromUrl;
