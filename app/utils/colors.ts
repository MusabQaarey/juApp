/**
 * Converts a hex color string to an RGB string (without alpha)
 * @param hex - The hex color string (e.g., '#FF5733' or 'FF5733')
 * @returns A string in the format 'r, g, b' (e.g., '255, 87, 51')
 */
export function hexToRgb(hex: string): string {
  // Remove the hash if it exists
  const hexColor = hex.replace('#', '');
  
  // Parse the hex values
  const r = parseInt(hexColor.substring(0, 2), 16);
  const g = parseInt(hexColor.substring(2, 4), 16);
  const b = parseInt(hexColor.substring(4, 6), 16);
  
  return `${r}, ${g}, ${b}`;
}
