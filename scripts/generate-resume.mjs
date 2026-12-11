import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { portfolioData } from '../src/data/portfolioData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const outputPath = path.resolve(__dirname, '../public/resume.pdf');

function escapePdfText(str) {
  return String(str)
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)')
    .replace(/[^\x20-\x7E]/g, '-');
}

function wrapText(text, maxChars) {
  const words = String(text).split(/\s+/);
  const lines = [];
  let current = '';
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length > maxChars && current) {
      lines.push(current);
      current = word;
    } else {
      current = candidate;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function buildResumePdf(data) {
  const ops = [];
  let y = 795; // A4 height = 842pt, start near top
  const left = 48;
  const right = 547;

  const drawText = (text, x, yPos, font = 'F1', size = 10, color = [0.15, 0.2, 0.28]) => {
    ops.push(
      `BT /${font} ${size} Tf ${color[0]} ${color[1]} ${color[2]} rg 1 0 0 1 ${x} ${yPos} Tm (${escapePdfText(
        text
      )}) Tj ET`
    );
  };

  const drawRule = (yPos, color = [0.82, 0.87, 0.94]) => {
    ops.push(`${color[0]} ${color[1]} ${color[2]} RG 0.8 w ${left} ${yPos} m ${right} ${yPos} l S`);
  };

  const sectionHeader = (title) => {
    y -= 14;
    drawText(title.toUpperCase(), left, y, 'F2', 10.5, [0.07, 0.34, 0.68]);
    y -= 5;
    drawRule(y, [0.18, 0.45, 0.8]);
    y -= 14;
  };

  // Header
  drawText(data.personal.name, left, y, 'F2', 20, [0.05, 0.09, 0.18]);
  y -= 17;
  drawText(data.personal.title, left, y, 'F2', 11, [0.12, 0.42, 0.78]);
  y -= 15;
  drawText(
    `${data.personal.email}  |  GitHub: ${data.personal.socials.github}  |  ${data.personal.location}`,
    left,
    y,
    'F1',
    9,
    [0.32, 0.38, 0.48]
  );
  y -= 10;
  drawRule(y, [0.82, 0.87, 0.94]);

  // Summary
  sectionHeader('Profile Summary');
  for (const line of wrapText(data.personal.heroIntro, 95)) {
    drawText(line, left, y, 'F1', 9.5);
    y -= 13;
  }

  // Education
  sectionHeader('Education');
  for (const edu of data.education) {
    drawText(`${edu.degree} — ${edu.institution}`, left, y, 'F2', 10, [0.06, 0.1, 0.2]);
    drawText(edu.period, right - 68, y, 'F1', 9.5, [0.35, 0.42, 0.52]);
    y -= 13;
    for (const line of wrapText(edu.summary, 94)) {
      drawText(line, left, y, 'F1', 9, [0.25, 0.3, 0.38]);
      y -= 12;
    }
    y -= 4;
  }

  // Technical Skills
  sectionHeader('Technical Skills');
  for (const group of data.skills) {
    const line = `${group.category}: ${group.items.join(', ')}`;
    drawText(line, left, y, 'F1', 9.5);
    y -= 13.5;
  }

  // Projects
  sectionHeader('Projects');
  for (const proj of data.projects) {
    drawText(`${proj.title} - ${proj.subtitle}`, left, y, 'F2', 10, [0.06, 0.1, 0.2]);
    y -= 12.5;
    drawText(`Tech Stack: ${proj.technologies.join(', ')}`, left, y, 'F1', 8.8, [0.12, 0.42, 0.78]);
    y -= 12;
    for (const line of wrapText(proj.description, 94)) {
      drawText(line, left, y, 'F1', 9, [0.22, 0.27, 0.35]);
      y -= 12;
    }
    y -= 5;
  }

  // Achievements & Certifications
  sectionHeader('Achievements & Certifications');
  for (const item of data.achievements) {
    const text = `[${item.type}] ${item.title} (${item.issuer}, ${item.date})`;
    for (const line of wrapText(text, 94)) {
      drawText(`- ${line}`, left, y, 'F1', 9.2);
      y -= 12.5;
    }
  }

  const streamContent = ops.join('\n');
  const objects = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>\nendobj\n',
    `4 0 obj\n<< /Length ${Buffer.byteLength(streamContent, 'utf8')} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
  ];

  let pdf = '%PDF-1.4\n';
  const offsets = [0];
  for (const obj of objects) {
    offsets.push(Buffer.byteLength(pdf, 'utf8'));
    pdf += obj;
  }

  const xrefStart = Buffer.byteLength(pdf, 'utf8');
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i <= objects.length; i += 1) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`;
  return pdf;
}

fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, buildResumePdf(portfolioData), 'utf8');
console.log(`Generated resume PDF at ${outputPath}`);
