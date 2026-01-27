// src/utils/readPdf.js
import * as pdfjsLib from 'pdfjs-dist';
pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.0.943/pdf.worker.min.js';


export async function readPdfContent(file) {
  try {
    if (!file) {
      throw new Error('No file provided');
    }

    return new Promise((resolve, reject) => {
      const fileReader = new FileReader();
      fileReader.onload = async (e) => {
        try {
          const typedarray = new Uint8Array(e.target.result);
          const loadingTask = pdfjsLib.getDocument({ data: typedarray });
          const pdf = await loadingTask.promise;
          let textContent = '';

          for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
            const page = await pdf.getPage(pageNumber);
            const textContentData = await page.getTextContent();

            // 添加调试信息
            console.log(`Pdf:`, pdf);
            console.log(`Page ${pageNumber} Text Items:`, textContentData.items);

            if (textContentData.items && Array.isArray(textContentData.items)) {
              const pageText = textContentData.items.map(item => item.str).filter(Boolean).join(' ');
              textContent += pageText + '\n';
            } else {
              console.warn(`Page ${pageNumber} has no text items.`);

              // 尝试使用 getOperatorList 和 TextExtractor
              const opList = await page.getOperatorList();
              const textDivs = pdfjsLib.renderTextLayer({
                textContentStream: opList,
                viewport: page.getViewport({ scale: 1.0 }),
                textDivs: []
              });

              const extractedText = textDivs.map(div => div.str).filter(Boolean).join(' ');
              if (extractedText) {
                console.log(`Extracted text using TextExtractor on Page ${pageNumber}:`, extractedText);
                textContent += extractedText + '\n';
              } else {
                console.warn(`Page ${pageNumber} has no extractable text.`);
              }
            }
          }

          console.log('Final Text Content:', textContent.trim());
          resolve(textContent.trim());
        } catch (err) {
          console.error('Error processing PDF file:', err);
          reject(err);
        }
      };

      fileReader.onerror = (error) => {
        console.error('File reading error:', error);
        reject(error);
      };

      fileReader.readAsArrayBuffer(file);
    });
  } catch (err) {
    console.error('Error reading or processing PDF file:', err);
    throw new Error('Invalid PDF file');
  }
}
