const StringUtils = require('../../src/utils/stringUtils');

describe('StringUtils', () => {
  describe('capitalize', () => {
    test('should capitalize first letter and lowercase rest', () => {
      expect(StringUtils.capitalize('hello')).toBe('Hello');
      expect(StringUtils.capitalize('HELLO')).toBe('Hello');
      expect(StringUtils.capitalize('hElLo')).toBe('Hello');
    });

    test('should throw error for non-string input', () => {
      expect(() => StringUtils.capitalize(123)).toThrow('Input must be a string');
    });
  });

  describe('reverse', () => {
    test('should reverse string correctly', () => {
      expect(StringUtils.reverse('hello')).toBe('olleh');
      expect(StringUtils.reverse('12345')).toBe('54321');
    });

    test('should handle empty string', () => {
      expect(StringUtils.reverse('')).toBe('');
    });
  });

  describe('isPalindrome', () => {
    test('should return true for palindromes', () => {
      expect(StringUtils.isPalindrome('racecar')).toBe(true);
      expect(StringUtils.isPalindrome('A man a plan a canal Panama')).toBe(true);
      expect(StringUtils.isPalindrome('12321')).toBe(true);
    });

    test('should return false for non-palindromes', () => {
      expect(StringUtils.isPalindrome('hello')).toBe(false);
      expect(StringUtils.isPalindrome('12345')).toBe(false);
    });
  });

  describe('countVowels', () => {
    test('should count vowels correctly', () => {
      expect(StringUtils.countVowels('hello world')).toBe(3);
      expect(StringUtils.countVowels('AEIOU')).toBe(5);
      expect(StringUtils.countVowels('bcdfg')).toBe(0);
    });
  });

  describe('truncate', () => {
    test('should truncate long strings', () => {
      expect(StringUtils.truncate('This is a long text', 10)).toBe('This is a...');
    });

    test('should not truncate short strings', () => {
      expect(StringUtils.truncate('Short', 10)).toBe('Short');
    });

    test('should use custom suffix', () => {
      expect(StringUtils.truncate('Long text here', 4, '***')).toBe('Long***');
    });
  });

  describe('slugify', () => {
    test('should convert string to slug', () => {
      expect(StringUtils.slugify('Hello World! This is a Test')).toBe('hello-world-this-is-a-test');
      expect(StringUtils.slugify('  Multiple   Spaces  ')).toBe('multiple-spaces');
    });
  });
});