const { Calculator, UserService, ProductService, StringUtils } = require('../../src/index');

describe('Integration Tests', () => {
  describe('Calculator Integration', () => {
    test('complex calculation workflow', () => {
      const calc = new Calculator();
      
      const result1 = calc.add(10, 5); // 15
      const result2 = calc.multiply(result1, 2); // 30
      const result3 = calc.subtract(result2, 8); // 22
      const finalResult = calc.divide(result3, 2); // 11
      
      expect(finalResult).toBe(11);
    });
  });

  describe('User and Product Service Integration', () => {
    test('complete user and product management workflow', () => {
      const userService = new UserService();
      const productService = new ProductService();

      // Add users
      const user1 = userService.addUser({
        name: 'Alice Johnson',
        email: 'alice@example.com',
        age: 28
      });

      const user2 = userService.addUser({
        name: 'Bob Smith',
        email: 'bob@example.com',
        age: 32
      });

      // Add products
      const product1 = productService.addProduct({
        name: 'Smartphone',
        price: 699.99,
        category: 'electronics'
      });

      const product2 = productService.addProduct({
        name: 'Book',
        price: 19.99,
        category: 'education'
      });

      // Verify data
      expect(userService.getAllUsers()).toHaveLength(2);
      expect(productService.getAllProducts()).toHaveLength(2);
      expect(productService.getProductsByCategory('electronics')).toHaveLength(1);
    });
  });
});