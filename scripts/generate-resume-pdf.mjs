import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import PDFDocument from 'pdfkit';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const readJson = (name) => JSON.parse(fs.readFileSync(path.join(root, 'src', 'data', name), 'utf8'));
const profile = readJson('profile.json');
const experience = readJson('experience.json');
const projects = readJson('projects.json').filter((project) => project.showOnResume);
const education = readJson('education.json');
const certifications = readJson('certifications.json');
const skills = readJson('skills.json');
const contact = readJson('contact.json');

const outputDirectory = path.join(root, 'public', 'files');
const outputPath = path.join(outputDirectory, 'hamed-amiri-resume.pdf');
fs.mkdirSync(outputDirectory, { recursive: true });

const doc = new PDFDocument({
  size: 'LETTER',
  margins: { top: 48, bottom: 48, left: 52, right: 52 },
  info: {
    Title: `${profile.name} - Resume`,
    Author: profile.name,
    Subject: `${profile.title} - Backend Engineering and Distributed Systems`,
    Keywords: 'Software Engineer, Backend Engineering, Software Architecture, Distributed Systems'
  }
});
const stream = fs.createWriteStream(outputPath);
doc.pipe(stream);

const pageWidth = doc.page.width;
const contentWidth = pageWidth - doc.page.margins.left - doc.page.margins.right;
const left = doc.page.margins.left;
const right = pageWidth - doc.page.margins.right;
const accent = '#E9571B';
const ink = '#202124';
const muted = '#5F6368';
const light = '#DADCE0';

function ensureSpace(height) {
  if (doc.y + height > doc.page.height - doc.page.margins.bottom) {
    doc.addPage();
    doc.y = doc.page.margins.top;
  }
}

function sectionHeading(label) {
  ensureSpace(34);
  doc.moveDown(0.45);
  doc.font('Helvetica-Bold').fontSize(10).fillColor(accent).text(label.toUpperCase(), left, doc.y, { characterSpacing: 1.1 });
  const y = doc.y + 5;
  doc.moveTo(left, y).lineTo(right, y).lineWidth(0.6).strokeColor(light).stroke();
  doc.y = y + 9;
}

function paragraph(text, options = {}) {
  const fontSize = options.fontSize ?? 9.3;
  const color = options.color ?? ink;
  const indent = options.indent ?? 0;
  const width = contentWidth - indent;
  const height = doc.heightOfString(text, { width, font: options.font ?? 'Helvetica', fontSize, lineGap: options.lineGap ?? 2 });
  ensureSpace(height + 4);
  doc.font(options.font ?? 'Helvetica').fontSize(fontSize).fillColor(color)
    .text(text, left + indent, doc.y, { width, lineGap: options.lineGap ?? 2, align: 'left' });
  doc.moveDown(options.after ?? 0.35);
}

function bullet(text) {
  const fontSize = 8.8;
  const indent = 12;
  const width = contentWidth - indent;
  const height = doc.heightOfString(text, { width, font: 'Helvetica', fontSize, lineGap: 1.4 });
  ensureSpace(height + 4);
  const y = doc.y;
  doc.font('Helvetica-Bold').fontSize(9).fillColor(accent).text('-', left + 1, y, { lineBreak: false });
  doc.font('Helvetica').fontSize(fontSize).fillColor(ink).text(text, left + indent, y, { width, lineGap: 1.4 });
  doc.moveDown(0.15);
}

function inlineHeading(primary, secondary = '') {
  ensureSpace(23);
  const y = doc.y;
  doc.font('Helvetica-Bold').fontSize(10).fillColor(ink).text(primary, left, y, { continued: Boolean(secondary) });
  if (secondary) doc.font('Helvetica').fontSize(8.5).fillColor(muted).text(`  |  ${secondary}`);
  doc.moveDown(0.15);
}

// Header band
const headerY = 38;
doc.save();
doc.rect(0, 0, pageWidth, 122).fill('#111113');
doc.rect(0, 0, 6, 122).fill(accent);
doc.restore();
doc.font('Helvetica-Bold').fontSize(25).fillColor('#FFFFFF').text(profile.name, left, headerY, { width: contentWidth });
doc.font('Helvetica').fontSize(11).fillColor('#F2A17D').text(profile.title, left, headerY + 34, { width: contentWidth });
const contacts = [contact.email, contact.phone, contact.githubDisplay, contact.linkedinDisplay].filter(Boolean).join('   |   ');
doc.font('Helvetica').fontSize(7.8).fillColor('#E6E6E8').text(contacts, left, headerY + 66, { width: contentWidth, lineBreak: true });
doc.y = 145;

sectionHeading('Professional Summary');
paragraph(profile.about.professionalSummary, { fontSize: 9.2, lineGap: 2.4, after: 0.15 });

sectionHeading('Professional Experience');
for (const item of experience) {
  inlineHeading(item.position, `${item.company}  |  ${item.employmentType}`);
  const locationAndDates = [item.location, `${item.startDate} - ${item.endDate}`].filter(Boolean).join('  |  ');
  paragraph(locationAndDates, { fontSize: 8, color: muted, after: 0.15 });
  for (const detail of item.responsibilities ?? []) bullet(detail);
  if (item.technologies?.length) paragraph(`Technologies: ${item.technologies.join(', ')}`, { fontSize: 8, color: muted, after: 0.45 });
}

if (profile.about.interests?.length) {
  sectionHeading('Engineering Interests');
  paragraph(profile.about.interests.join('  |  '), { fontSize: 8.8, after: 0.2 });
}

sectionHeading('Technical Skills');
for (const group of skills) {
  const label = `${group.title}: `;
  const value = group.items.join(', ');
  paragraph(`${label}${value}`, { fontSize: 8.8, after: 0.22 });
}

sectionHeading('Selected Projects');
for (const project of projects) {
  inlineHeading(project.name, project.subtitle);
  paragraph(project.description, { fontSize: 8.8, after: 0.2 });
  for (const highlight of project.highlights ?? []) bullet(highlight);
  if (project.technologies?.length) paragraph(`Technologies: ${project.technologies.join(', ')}`, { fontSize: 8, color: muted, after: 0.35 });
  paragraph(`Repository: ${project.url}`, { fontSize: 8, color: accent, after: 0.35 });
}

if (education.length) {
  sectionHeading('Education');
  for (const item of education) {
    inlineHeading(item.qualification, item.institution);
    if (item.period) paragraph(item.period, { fontSize: 8, color: muted });
    if (item.description) paragraph(item.description, { fontSize: 8.8 });
  }
}

if (certifications.length) {
  sectionHeading('Certifications');
  for (const item of certifications) {
    inlineHeading(item.name, item.issuer);
    if (item.date) paragraph(item.date, { fontSize: 8, color: muted });
  }
}

// Subtle footer on the final page.
const footerY = doc.page.height - 34;
doc.moveTo(left, footerY - 8).lineTo(right, footerY - 8).lineWidth(0.5).strokeColor(light).stroke();
doc.font('Helvetica').fontSize(7.5).fillColor(muted).text(`${profile.name}  |  ${profile.siteUrl}`, left, footerY, { width: contentWidth, align: 'center' });

doc.end();
await new Promise((resolve, reject) => {
  stream.on('finish', resolve);
  stream.on('error', reject);
});
console.log(`Generated ${path.relative(root, outputPath)}`);
