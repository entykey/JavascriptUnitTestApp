const Calculator = require('../../src/utils/calculator');

describe('Calculator', () => {
  let calculator;

  beforeEach(() => {
    calculator = new Calculator();
  });

  describe('add', () => {
    test('should add two positive numbers correctly', () => {
      expect(calculator.add(2, 3)).toBe(5);
    });

    test('should add positive and negative numbers correctly', () => {
      expect(calculator.add(5, -3)).toBe(2);
    });

    test('should add decimal numbers correctly', () => {
      expect(calculator.add(2.5, 3.7)).toBeCloseTo(6.2);
    });
  });

  describe('subtract', () => {
    test('should subtract two numbers correctly', () => {
      expect(calculator.subtract(10, 4)).toBe(6);
    });

    test('should handle negative results', () => {
      expect(calculator.subtract(5, 10)).toBe(-5);
    });
  });

  describe('multiply', () => {
    test('should multiply two numbers correctly', () => {
      expect(calculator.multiply(6, 7)).toBe(42);
    });

    test('should multiply by zero correctly', () => {
      expect(calculator.multiply(5, 0)).toBe(0);
    });

    test('should handle negative multiplication', () => {
      expect(calculator.multiply(5, -3)).toBe(-15);
    });
  });

  describe('divide', () => {
    test('should divide two numbers correctly', () => {
      expect(calculator.divide(15, 3)).toBe(5);
    });

    test('should handle decimal results', () => {
      expect(calculator.divide(10, 3)).toBeCloseTo(3.333, 3);
    });

    test('should throw error when dividing by zero', () => {
      expect(() => calculator.divide(10, 0)).toThrow('Division by zero is not allowed');
    });
  });

  describe('power', () => {
    test('should calculate power correctly', () => {
      expect(calculator.power(2, 3)).toBe(8);
    });

    test('should handle power of zero', () => {
      expect(calculator.power(5, 0)).toBe(1);
    });
  });

  describe('squareRoot', () => {
    test('should calculate square root correctly', () => {
      expect(calculator.squareRoot(16)).toBe(4);
    });

    test('should throw error for negative numbers', () => {
      expect(() => calculator.squareRoot(-4)).toThrow('Cannot calculate square root of negative number');
    });
  });

  describe('factorial', () => {
    test('should calculate factorial correctly', () => {
      expect(calculator.factorial(5)).toBe(120);
    });

    test('should return 1 for factorial of 0', () => {
      expect(calculator.factorial(0)).toBe(1);
    });

    test('should throw error for negative numbers', () => {
      expect(() => calculator.factorial(-1)).toThrow('Factorial is not defined for negative numbers');
    });
  });
});