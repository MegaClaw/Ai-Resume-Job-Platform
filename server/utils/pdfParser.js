const pdfParse = require('pdf-parse');

/**
 * Extract raw text from a PDF buffer (stream-based, no disk write)
 * @param {Buffer} buffer - PDF file buffer from multer memoryStorage
 * @returns {string} Extracted text
 */
const extractTextFromPDF = async (buffer) => {
  try {
    const data = await pdfParse(buffer);
    const text = data.text.trim();

    if (!text || text.length < 50) {
      throw new Error('Could not extract meaningful text from PDF. Try a text-based PDF.');
    }

    return text;
  } catch (error) {
    throw new Error(`PDF parsing failed: ${error.message}`);
  }
};

module.exports = { extractTextFromPDF };
