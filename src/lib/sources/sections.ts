export interface TextSection { id: string; title: string; text: string; }

export function splitSections(text: string, title: string): TextSection[] {
  const lines = text.replace(/\r\n?/g, "\n").trim().split("\n");
  const groups: { title: string; text: string }[] = [];
  let heading = title;
  let buffer: string[] = [];
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    const isolated = (i === 0 || !lines[i - 1].trim()) && (i === lines.length - 1 || !lines[i + 1].trim());
    const isHeading = isolated && line.length > 0 && line.length < 100 && (/^(?:CHAPTER|ADVENTURE|STORY|PART)\b/i.test(line) || /^[IVXLCDM]+\.?$/.test(line) || (/^[A-Z][A-Z\s\d:,'’\-!.]+$/.test(line) && /[A-Z]{3}/.test(line)));
    if (isHeading) {
      if (buffer.join("\n").trim()) groups.push({ title: heading, text: buffer.join("\n").trim() });
      heading = line;
      buffer = [line];
    } else buffer.push(lines[i]);
  }
  if (buffer.join("\n").trim()) groups.push({ title: heading, text: buffer.join("\n").trim() });
  const result: TextSection[] = [];
  for (const group of groups) {
    let rest = group.text;
    let part = 1;
    while (rest.length) {
      let end = Math.min(rest.length, 20_000);
      if (end < rest.length) {
        const boundary = rest.lastIndexOf("\n\n", end);
        if (boundary > 0) end = boundary;
      }
      result.push({ id: `section-${result.length + 1}`, title: group.title + (group.text.length > 20_000 ? ` (part ${part++})` : ""), text: rest.slice(0, end).trim() });
      rest = rest.slice(end).trim();
    }
  }
  return result;
}
