import JSZip from 'jszip';
import xml2js from 'xml2js';

export async function readPPTContent(file) {
  try {
    const zip = new JSZip();
    const content = await zip.loadAsync(file);

    let textContent = [];

    // 遍历所有文件
    const slideFiles = Object.keys(content.files).filter(path => path.startsWith('ppt/slides/slide') && path.endsWith('.xml'));

    if (slideFiles.length === 0) {
      console.warn('在PPT文件中找不到幻灯片文件。');
      return '';
    }

    const promises = slideFiles.map(async (relativePath) => {
      try {
        const slideContent = await content.files[relativePath].async('string');
        return parseSlideContent(slideContent, textContent);
      } catch (err) {
        console.error(`读取幻灯片内容错误 ${relativePath}:`, err);
        return '';
      }
    });

    await Promise.all(promises);

    return textContent.join(' ').trim();
  } catch (err) {
    console.error('PPT文件加载或处理错误:', err);
    throw new Error('无效的PPT文件');
  }
}

function parseSlideContent(slideContent, textContent) {
  return new Promise((resolve) => {
    xml2js.parseString(slideContent, { explicitArray: false }, (err, result) => {
      if (err) {
        console.error('解析XML错误:', err);
        resolve('');
        return;
      }

      // 打印解析结果以调试
      console.log('已解析的XML幻灯片:', result);

      extractTextFromElements(result['p:sld']?.['p:cSld']?.['p:spTree']?.['p:sp'], textContent);
      resolve('');
    });
  });
}

function extractTextFromElements(elements, textContent) {
  if (!elements) return;

  if (Array.isArray(elements)) {
    elements.forEach(element => extractTextFromBody(element['p:txBody'], textContent));
  } else {
    extractTextFromBody(elements['p:txBody'], textContent);
  }
}

function extractTextFromBody(txBody, textContent) {
  if (!txBody) return;

  const paragraphs = txBody['a:p'];
  if (Array.isArray(paragraphs)) {
    paragraphs.forEach(paragraph => extractTextFromRuns(paragraph['a:r'], textContent));
  } else if (typeof paragraphs === 'object') {
    extractTextFromRuns(paragraphs['a:r'], textContent);
  }
}

function extractTextFromRuns(runs, textContent) {
  if (Array.isArray(runs)) {
    runs.forEach(run => {
      const text = run['a:t'] || '';
      textContent.push(text);
    });
  } else if (typeof runs === 'object') {
    const text = runs['a:t'] || '';
    textContent.push(text);
  }
}
