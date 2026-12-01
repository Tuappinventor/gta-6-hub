const optimizedCover = /^\/storage\/v1\/object\/public\/article-images\/cover\/(?:[a-f0-9]{24}|portada-editorial-vice-hub)\.webp$/;

export function articleThumbnail(imageUrl) {
  const storageUrl = window.VICEHUB_CONFIG?.url;
  if (!imageUrl || !storageUrl) return imageUrl;

  try {
    const url = new URL(imageUrl);
    const storage = new URL(storageUrl);
    if (url.origin === storage.origin && optimizedCover.test(url.pathname)) {
      url.pathname = url.pathname.replace('/cover/', '/thumb/');
      return url.href;
    }
  } catch {
    return imageUrl;
  }

  return imageUrl;
}
