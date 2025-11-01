class StringUtils {
  static capitalize(str) {
    if (typeof str !== 'string') {
      throw new Error('Input must be a string');
    }
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
  }

  static reverse(str) {
    if (typeof str !== 'string') {
      throw new Error('Input must be a string');
    }
    return str.split('').reverse().join('');
  }

  static isPalindrome(str) {
    if (typeof str !== 'string') {
      throw new Error('Input must be a string');
    }
    const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, '');
    return cleaned === this.reverse(cleaned);
  }

  static countVowels(str) {
    if (typeof str !== 'string') {
      throw new Error('Input must be a string');
    }
    const vowels = str.match(/[aeiou]/gi);
    return vowels ? vowels.length : 0;
  }

  static truncate(str, length, suffix = '...') {
    if (typeof str !== 'string') {
      throw new Error('Input must be a string');
    }
    if (str.length <= length) {
      return str;
    }

    // Cắt tại vị trí length rồi trim
    const truncated = str.slice(0, length).trim();

    return truncated + suffix;
  }

  static slugify(str) {
    if (typeof str !== 'string') {
      throw new Error('Input must be a string');
    }
    return str
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }
}

module.exports = StringUtils;
