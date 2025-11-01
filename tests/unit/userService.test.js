const UserService = require('../../src/services/userService');

describe('UserService', () => {
  let userService;

  beforeEach(() => {
    userService = new UserService();
  });

  describe('addUser', () => {
    test('should add a user with valid data', () => {
      const userData = {
        name: 'John Doe',
        email: 'john@example.com',
        age: 30
      };

      const user = userService.addUser(userData);

      expect(user.id).toBeDefined();
      expect(user.name).toBe(userData.name);
      expect(user.email).toBe(userData.email);
      expect(user.age).toBe(userData.age);
      expect(user.createdAt).toBeDefined();
    });

    test('should throw error when name is missing', () => {
      const userData = {
        email: 'john@example.com'
      };

      expect(() => userService.addUser(userData)).toThrow('User must have name and email');
    });

    test('should throw error when email is invalid', () => {
      const userData = {
        name: 'John Doe',
        email: 'invalid-email'
      };

      expect(() => userService.addUser(userData)).toThrow('Invalid email format');
    });
  });

  describe('getUserById', () => {
    test('should return user by id', () => {
      const user = userService.addUser({
        name: 'John Doe',
        email: 'john@example.com'
      });

      const foundUser = userService.getUserById(user.id);
      expect(foundUser).toEqual(user);
    });

    test('should return undefined for non-existent id', () => {
      const foundUser = userService.getUserById('non-existent');
      expect(foundUser).toBeUndefined();
    });
  });

  describe('updateUser', () => {
    test('should update user successfully', () => {
      const user = userService.addUser({
        name: 'John Doe',
        email: 'john@example.com'
      });

      const updates = { name: 'John Smith', age: 31 };
      const updatedUser = userService.updateUser(user.id, updates);

      expect(updatedUser.name).toBe('John Smith');
      expect(updatedUser.age).toBe(31);
      expect(updatedUser.updatedAt).toBeDefined();
    });

    test('should throw error when updating non-existent user', () => {
      expect(() => userService.updateUser('non-existent', { name: 'New Name' }))
        .toThrow('User not found');
    });
  });

  describe('deleteUser', () => {
    test('should delete user successfully', () => {
      const user = userService.addUser({
        name: 'John Doe',
        email: 'john@example.com'
      });

      const deletedUser = userService.deleteUser(user.id);
      expect(deletedUser).toEqual(user);
      expect(userService.getAllUsers()).toHaveLength(0);
    });

    test('should throw error when deleting non-existent user', () => {
      expect(() => userService.deleteUser('non-existent'))
        .toThrow('User not found');
    });
  });

  describe('getUsersByAgeRange', () => {
    beforeEach(() => {
      userService.addUser({ name: 'User1', email: 'user1@test.com', age: 25 });
      userService.addUser({ name: 'User2', email: 'user2@test.com', age: 30 });
      userService.addUser({ name: 'User3', email: 'user3@test.com', age: 35 });
    });

    test('should filter users by age range', () => {
      const users = userService.getUsersByAgeRange(28, 32);
      expect(users).toHaveLength(1);
      expect(users[0].age).toBe(30);
    });
  });
});