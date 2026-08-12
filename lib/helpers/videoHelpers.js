export const getYoutubeId = (url = "") => {
  const match = url.match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/))([a-zA-Z0-9_-]{11})/
  );
  return match?.[1] || null;
};

export const getVideoThumbnail = (url = "", fallback = "") => {
  if (fallback) return fallback;
  const youtubeId = getYoutubeId(url);
  if (youtubeId) {
    return `https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`;
  }
  return "";
};

export const getEmbedUrl = (url = "") => {
  const youtubeId = getYoutubeId(url);
  if (youtubeId) {
    return `https://www.youtube.com/embed/${youtubeId}`;
  }
  return url;
};
