// src/utils/readDoc.js
import mammoth from 'mammoth';

export async function readDocxContent(file) {
  try {
    const arrayBuffer = await file.arrayBuffer();
    const result = await mammoth.convertToHtml({ arrayBuffer: arrayBuffer });
    const textContent = result.value.replace(/<[^>]*>/g, ''); // Remove HTML tags to get plain text
    return textContent.trim();
  } catch (err) {
    console.error('Error reading or processing DOCX file:', err);
    throw new Error('Invalid DOCX file');
  }
}
