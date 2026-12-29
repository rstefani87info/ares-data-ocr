import Tesseract from 'tesseract.js';

/**
 * @description doclets.textRecognizer.recognizeText
 * @param {string|Buffer} image - The image path or buffer
 * @param {string} [language='eng'] - The language code (e.g. 'eng', 'ita')
 * @returns {Promise<string>} The recognized text
 */
export async function recognizeText(image, language = 'eng') {
  if (!image) {
    const error = new Error('missingArgument');
    error.code = 'missingArgument';
    throw error;
  }

  try {
    const { data: { text } } = await Tesseract.recognize(image, language);
    return text;
  } catch (err) {
    const error = new Error('recognitionFailed');
    error.code = 'recognitionFailed';
    error.originalError = err;
    throw error;
  }
}

