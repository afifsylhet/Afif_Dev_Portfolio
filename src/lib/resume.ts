import { profile } from "@/lib/data/profile";

/** In-browser resume viewer route */
export const RESUME_VIEW_PATH = "/resume";

/** Server route — resolves active resume URL and redirects to a working download */
export const RESUME_DOWNLOAD_PATH = "/api/resume/download";

/** Default PDF served from /public (overridden by CMS when set) */
export const DEFAULT_RESUME_PDF_PATH = profile.resumeUrl;

export const RESUME_DOWNLOAD_FILENAME = "Afif-Ahmed-Resume.pdf";
