class UserService {
  constructor() {
    this.users = [];
  }

  addUser(user) {
    if (!user.name || !user.email) {
      throw new Error('User must have name and email');
    }

    if (!this.isValidEmail(user.email)) {
      throw new Error('Invalid email format');
    }

    const newUser = {
      id: this.generateId(),
      name: user.name,
      email: user.email,
      age: user.age || null,
      createdAt: new Date().toISOString(),
    };

    this.users.push(newUser);
    return newUser;
  }

  getUserById(id) {
    return this.users.find(user => user.id === id);
  }

  getUserByEmail(email) {
    return this.users.find(user => user.email === email);
  }

  getAllUsers() {
    return [...this.users];
  }

  updateUser(id, updates) {
    const userIndex = this.users.findIndex(user => user.id === id);
    
    if (userIndex === -1) {
      throw new Error('User not found');
    }

    if (updates.email && !this.isValidEmail(updates.email)) {
      throw new Error('Invalid email format');
    }

    this.users[userIndex] = {
      ...this.users[userIndex],
      ...updates,
      updatedAt: new Date().toISOString(),
    };

    return this.users[userIndex];
  }

  deleteUser(id) {
    const userIndex = this.users.findIndex(user => user.id === id);
    
    if (userIndex === -1) {
      throw new Error('User not found');
    }

    return this.users.splice(userIndex, 1)[0];
  }

  getUsersByAgeRange(minAge, maxAge) {
    return this.users.filter(user => user.age >= minAge && user.age <= maxAge);
  }

  isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  generateId() {
    return Math.random().toString(36).substr(2, 9);
  }
}

module.exports = UserService;