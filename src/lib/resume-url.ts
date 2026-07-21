/** Parse a Google Drive share / view / preview URL into a file id. */
export function extractGoogleDriveFileId(url: string): string | null {
  const patterns = [
    /\/file\/d\/([a-zA-Z0-9_-]+)/,
    /\/open\?id=([a-zA-Z0-9_-]+)/,
    /[?&]id=([a-zA-Z0-9_-]+)/,
  ];

  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match?.[1]) return match[1];
  }

  return null;
}

export function isGoogleDriveUrl(url: string): boolean {
  return (
    url.includes("drive.google.com") || extractGoogleDriveFileId(url) !== null
  );
}

export function getGoogleDrivePreviewUrl(url: string): string {
  const id = extractGoogleDriveFileId(url);
  return id ? `https://drive.google.com/file/d/${id}/preview` : url;
}

export function getGoogleDriveViewUrl(url: string): string {
  const id = extractGoogleDriveFileId(url);
  return id ? `https://drive.google.com/file/d/${id}/view` : url;
}

export function getGoogleDriveDownloadUrl(url: string): string {
  const id = extractGoogleDriveFileId(url);
  return id
    ? `https://drive.usercontent.google.com/download?id=${id}&export=download&confirm=t`
    : url;
}

export interface ResolvedResumeUrls {
  source: string;
  embedUrl: string;
  openUrl: string;
  downloadUrl: string;
  isGoogleDrive: boolean;
}

/** Normalize any resume URL (Google Drive share link or direct PDF) for embed/open/download. */
export function resolveResumeUrls(url: string): ResolvedResumeUrls {
  if (isGoogleDriveUrl(url)) {
    return {
      source: url,
      embedUrl: getGoogleDrivePreviewUrl(url),
      openUrl: getGoogleDriveViewUrl(url),
      downloadUrl: getGoogleDriveDownloadUrl(url),
      isGoogleDrive: true,
    };
  }

  return {
    source: url,
    embedUrl: url,
    openUrl: url,
    downloadUrl: url,
    isGoogleDrive: false,
  };
}
