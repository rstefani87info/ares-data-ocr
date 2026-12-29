import { jest } from '@jest/globals';

jest.unstable_mockModule('tesseract.js', () => ({
  default: {
    recognize: jest.fn()
  }
}));

const { recognizeText } = await import('./textRecognizer.js');
const TesseractModule = await import('tesseract.js');
const Tesseract = TesseractModule.default;

describe('textRecognizer', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('recognizeText', () => {
    it('should resolve with text when recognition is successful', async () => {
      const mockText = 'Hello World';
      Tesseract.recognize.mockResolvedValue({
        data: { text: mockText }
      });

      const result = await recognizeText('dummy_path.png', 'eng');
      expect(result).toBe(mockText);
      expect(Tesseract.recognize).toHaveBeenCalledWith('dummy_path.png', 'eng');
    });

    it('should throw an error with code missingArgument if image is not provided', async () => {
      await expect(recognizeText()).rejects.toThrow();
      try {
        await recognizeText();
      } catch (err) {
        expect(err.code).toBe('missingArgument');
      }
    });

    it('should throw an error with code recognitionFailed if tesseract fails', async () => {
      const originalError = new Error('Tesseract Error');
      Tesseract.recognize.mockRejectedValue(originalError);

      await expect(recognizeText('dummy_path.png', 'eng')).rejects.toThrow();
      try {
        await recognizeText('dummy_path.png', 'eng');
      } catch (err) {
        expect(err.code).toBe('recognitionFailed');
        expect(err.originalError).toBe(originalError);
      }
    });
  });
});
