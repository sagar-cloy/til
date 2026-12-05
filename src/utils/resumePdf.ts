import { EDUCATION, PROFILE, PROJECTS, SKILLS } from '../data/portfolio';

/**
 * Escapes characters required by PDF literal string syntax inside parentheses.
 * Also maps common Unicode punctuation to WinAnsi-safe ASCII characters so
 * standard Helvetica renders cleanly across every PDF viewer.
 */
export function escapePdfText(input: string): string {
  const asciiSafe = input
    .replaceAll('\u2013', '-')
    .replaceAll('\u2014', '--')
    .replaceAll('\u00B7', '|')
    .replaceAll('\u2018', "'")
    .replaceAll('\u2019', "'")
    .replaceAll('\u201C', '"')
    .replaceAll('\u201D', '"');

  return asciiSafe
    .replaceAll('\\', '\\\\')
    .replaceAll('(', '\\(')
    .replaceAll(')', '\\)');
}

/**
 * Wraps a line of text at word boundaries to fit a target character width.
 */
export function wrapText(text: string, maxChars: number): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current = `${current} ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }

  if (current) {
    lines.push(current);
  }

  return lines;
}

/**
 * Builds a standards-compliant, single-page PDF 1.4 document containing
 * Sagar's formatted placeholder resume using built-in PDF Type1 fonts.
 */
export function buildResumePdfBytes(): Uint8Array {
  const commands: string[] = [];
  let y = 748;
  const left = 54;
  const right = 558;

  const drawText = (
    text: string,
    x: number,
    yPos: number,
    size: number,
    font: 'F1' | 'F2' = 'F1',
    rgb: [number, number, number] = [0.1, 0.13, 0.2]
  ) => {
    commands.push(
      `BT /${font} ${size} Tf ${rgb[0].toFixed(3)} ${rgb[1].toFixed(3)} ${rgb[2].toFixed(3)} rg 1 0 0 1 ${x} ${yPos} Tm (${escapePdfText(text)}) Tj ET`
    );
  };

  const drawRule = (yPos: number, rgb: [number, number, number] = [0.82, 0.85, 0.91]) => {
    commands.push(
      `${rgb[0].toFixed(3)} ${rgb[1].toFixed(3)} ${rgb[2].toFixed(3)} RG 0.75 w ${left} ${yPos} m ${right} ${yPos} l S`
    );
  };

  // Top accent bar (subtle navy-indigo)
  commands.push(`0.145 0.388 0.922 rg 0 784 612 8 re f`);

  // Header
  drawText(PROFILE.name, left, y, 26, 'F2', [0.04, 0.07, 0.16]);
  y -= 20;
  drawText(PROFILE.fullTitle, left, y, 11.5, 'F2', [0.23, 0.32, 0.65]);
  y -= 16;
  drawText(
    `SRN: ${PROFILE.srn}  |  ${PROFILE.university}, ${PROFILE.location}`,
    left,
    y,
    9.5,
    'F1',
    [0.32, 0.37, 0.46]
  );
  y -= 13;
  drawText(
    `Email: ${PROFILE.contact.email}  |  ${PROFILE.contact.githubHandle}  |  ${PROFILE.contact.linkedinHandle}`,
    left,
    y,
    9,
    'F1',
    [0.32, 0.37, 0.46]
  );
  y -= 14;
  drawRule(y, [0.23, 0.32, 0.65]);

  // Summary
  y -= 22;
  drawText('SUMMARY', left, y, 10, 'F2', [0.15, 0.24, 0.56]);
  y -= 15;
  for (const line of wrapText(PROFILE.heroIntro, 92)) {
    drawText(line, left, y, 10, 'F1', [0.15, 0.18, 0.25]);
    y -= 14;
  }

  // Education
  y -= 12;
  drawRule(y);
  y -= 20;
  drawText('EDUCATION', left, y, 10, 'F2', [0.15, 0.24, 0.56]);
  y -= 17;
  drawText(`${EDUCATION.institution} - ${EDUCATION.location}`, left, y, 11, 'F2', [0.05, 0.08, 0.16]);
  drawText(EDUCATION.duration, 476, y, 9.5, 'F1', [0.32, 0.37, 0.46]);
  y -= 14;
  drawText(
    `${EDUCATION.degree} in ${EDUCATION.program} (${EDUCATION.standing})`,
    left,
    y,
    10,
    'F1',
    [0.15, 0.18, 0.25]
  );
  y -= 14;
  drawText(`Student Registration Number (SRN): ${EDUCATION.srn}`, left, y, 9.5, 'F1', [0.32, 0.37, 0.46]);
  y -= 15;
  for (const line of wrapText(`Coursework: ${EDUCATION.coreCoursework.join(', ')}`, 92)) {
    drawText(line, left, y, 9.5, 'F1', [0.25, 0.3, 0.38]);
    y -= 13;
  }

  // Technical Skills
  y -= 12;
  drawRule(y);
  y -= 20;
  drawText('TECHNICAL SKILLS', left, y, 10, 'F2', [0.15, 0.24, 0.56]);
  y -= 17;
  drawText(
    `Programming & Web: ${SKILLS.map((s) => s.name).join('  |  ')}`,
    left,
    y,
    10.5,
    'F2',
    [0.08, 0.11, 0.2]
  );
  y -= 15;
  for (const skill of SKILLS) {
    drawText(
      `- ${skill.name} (${skill.category}): ${skill.context}`,
      left + 6,
      y,
      9.2,
      'F1',
      [0.2, 0.24, 0.32]
    );
    y -= 13.5;
  }

  // Projects
  y -= 10;
  drawRule(y);
  y -= 20;
  drawText('PROJECTS', left, y, 10, 'F2', [0.15, 0.24, 0.56]);
  y -= 18;

  for (const project of PROJECTS) {
    drawText(`${project.title} - ${project.subtitle}`, left, y, 10.5, 'F2', [0.05, 0.08, 0.16]);
    drawText(project.year, 532, y, 9.5, 'F1', [0.32, 0.37, 0.46]);
    y -= 13;
    drawText(
      `Tech: ${project.technologies.join(', ')}  |  ${project.githubUrl.replace('https://', '')}`,
      left,
      y,
      8.8,
      'F1',
      [0.23, 0.32, 0.65]
    );
    y -= 13;
    for (const line of wrapText(project.summary, 94)) {
      drawText(line, left, y, 9.4, 'F1', [0.18, 0.22, 0.3]);
      y -= 12.8;
    }
    y -= 10;
  }

  // Placeholder footer note
  drawRule(58);
  drawText(
    'PLACEHOLDER RESUME DOCUMENT - Generated from portfolio data. Replace with finalized PDF in public/resume.pdf.',
    left,
    40,
    8.2,
    'F1',
    [0.45, 0.5, 0.58]
  );

  const streamContent = commands.join('\n');
  const encoder = new TextEncoder();
  const streamBytesLength = encoder.encode(streamContent).length;

  const objects: string[] = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n',
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
    `6 0 obj\n<< /Length ${streamBytesLength} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
  ];

  const header = '%PDF-1.4\n';
  const offsets: number[] = [0];
  let cursor = encoder.encode(header).length;

  for (const obj of objects) {
    offsets.push(cursor);
    cursor += encoder.encode(obj).length;
  }

  const xrefLines = [`xref\n0 ${objects.length + 1}\n`, '0000000000 65535 f \n'];
  for (let i = 1; i < offsets.length; i += 1) {
    xrefLines.push(`${String(offsets[i]).padStart(10, '0')} 00000 n \n`);
  }

  const trailer = `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${cursor}\n%%EOF\n`;
  const pdfString = header + objects.join('') + xrefLines.join('') + trailer;

  return encoder.encode(pdfString);
}

/**
 * Triggers a browser download of Sagar's placeholder PDF resume.
 */
export function downloadPlaceholderResume(): void {
  const bytes = buildResumePdfBytes();
  const copy = new Uint8Array(bytes.byteLength);
  copy.set(bytes);
  const blob = new Blob([copy.buffer], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = PROFILE.resumeFilename;
  link.rel = 'noopener';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  window.setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 1500);
}
