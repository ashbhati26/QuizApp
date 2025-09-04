export function decodeHtml(html: string): string {
  if (!html) return '';
  
  const textArea = document.createElement('textarea');
  textArea.innerHTML = html;
  return textArea.value;
}

export function decodeUrl(str: string): string {
  if (!str) return '';
  
  try {
    return decodeURIComponent(str);
  } catch (error) {
    console.warn('Failed to decode URL string:', str, error);
    return str;
  }
}

export function sanitizeText(text: string): string {
  return text
    .replace(/\s+/g, ' ')
    .replace(/\n\s*\n/g, '\n')
    .trim();
}