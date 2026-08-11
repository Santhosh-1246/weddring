export function getSafeImageUrl(url: string | undefined): string {
  if (!url) return "/images/hero1.jpg";
  if (url.startsWith("data:") || url.startsWith("blob:")) return url;

  try {
    if (url.startsWith("http://") || url.startsWith("https://")) {
      // Replace unencoded hashes or spaces in external URLs if any
      const sanitized = url.replace(/#/g, "%23");
      const parsed = new URL(sanitized);
      return parsed.href;
    }
    // Encode relative paths (e.g. /images/RAJKUMAR & BARGAVI/...)
    return encodeURI(url).replace(/#/g, "%23");
  } catch (e) {
    return encodeURI(url).replace(/#/g, "%23");
  }
}
