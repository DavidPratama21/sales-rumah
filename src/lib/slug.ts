/** Ubah teks jadi slug URL: "Nova Prime+" -> "nova-prime-plus" */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/\+/g, "-plus")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
