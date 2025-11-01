const Calculator = require('./utils/calculator');
const UserService = require('./services/userService');
const ProductService = require('./services/productService');
const StringUtils = require('./utils/stringUtils');

// Demo application
function runDemo() {
  console.log('=== JavaScript Unit Test Demo ===\n');

  // Calculator demo
  const calc = new Calculator();
  console.log('Calculator Demo:');
  console.log(`5 + 3 = ${calc.add(5, 3)}`);
  console.log(`10 - 4 = ${calc.subtract(10, 4)}`);
  console.log(`6 * 7 = ${calc.multiply(6, 7)}`);
  console.log(`15 / 3 = ${calc.divide(15, 3)}`);
  console.log(`2^8 = ${calc.power(2, 8)}`);
  console.log(`5! = ${calc.factorial(5)}\n`);

  // User Service demo
  const userService = new UserService();
  const user1 = userService.addUser({
    name: 'John Doe',
    email: 'john@example.com',
    age: 30
  });
  console.log('User Service Demo:');
  console.log('Added user:', user1);
  console.log('All users:', userService.getAllUsers());
  console.log();

  // Product Service demo
  const productService = new ProductService();
  const product1 = productService.addProduct({
    name: 'Laptop',
    price: 999.99,
    category: 'electronics'
  });
  console.log('Product Service Demo:');
  console.log('Added product:', product1);
  console.log('All products:', productService.getAllProducts());
  console.log();

  // String Utils demo
  console.log('String Utils Demo:');
  console.log(`Capitalize 'hello': ${StringUtils.capitalize('hello')}`);
  console.log(`Reverse 'javascript': ${StringUtils.reverse('javascript')}`);
  console.log(`Is 'racecar' palindrome: ${StringUtils.isPalindrome('racecar')}`);
  console.log(`Vowels in 'hello world': ${StringUtils.countVowels('hello world')}`);
  console.log(`Truncate: ${StringUtils.truncate('This is a long text', 10)}`);
  console.log(`Slugify: ${StringUtils.slugify('Hello World! This is a Test')}`);
}

if (require.main === module) {
  runDemo();
}

module.exports = {
  Calculator,
  UserService,
  ProductService,
  StringUtils,
  runDemo
};