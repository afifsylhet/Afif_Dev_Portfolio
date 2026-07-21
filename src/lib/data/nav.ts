export const navLinks = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Skills", href: "/#skills" },
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/#projects" },
  { label: "Education", href: "/#education" },
  { label: "Testimonials", href: "/#testimonials" },
  { label: "Contact", href: "/#contact" },
] as const;

/** Section id from a nav href like `/#about` or `#about`. */
export function sectionId(href: string) {
  const hashIndex = href.indexOf("#");
  return hashIndex >= 0 ? href.slice(hashIndex + 1) : href.replace(/^\//, "");
}

/** Always use root-absolute hash paths so the browser replaces the hash instead of appending. */
export function sectionPath(idOrHash: string) {
  return `/#${sectionId(idOrHash)}`;
}
