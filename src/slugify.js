// Convert an arbitrary string into a URL-safe slug.
export function slugify(input, separator = '-') {
  const escapedSeparator = separator.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const separatorEdges = new RegExp(`^${escapedSeparator}+|${escapedSeparator}+$`, 'g');

  return String(input)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, separator)
    .replace(separatorEdges, '');
}
