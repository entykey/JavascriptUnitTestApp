const Calculator = require('../../src/utils/calculator');

describe('Performance Tests', () => {
  let calculator;

  beforeEach(() => {
    calculator = new Calculator();
  });

  test('factorial performance with large numbers', () => {
    const startTime = process.hrtime();
    
    // This should complete quickly
    const result = calculator.factorial(20);
    
    const endTime = process.hrtime(startTime);
    const executionTime = endTime[0] * 1000 + endTime[1] / 1000000; // Convert to milliseconds
    
    expect(executionTime).toBeLessThan(100); // Should complete in less than 100ms
    expect(result).toBe(2432902008176640000);
  });

  test('multiple operations performance', () => {
    const startTime = process.hrtime();
    
    for (let i = 0; i < 1000; i++) {
      calculator.add(i, i + 1);
      calculator.multiply(i, i * 2);
    }
    
    const endTime = process.hrtime(startTime);
    const executionTime = endTime[0] * 1000 + endTime[1] / 1000000;
    
    expect(executionTime).toBeLessThan(50); // Should complete in less than 50ms
  });
});