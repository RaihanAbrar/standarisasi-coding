const User = require('../src/User');

describe('User', () => {
  describe('when created with valid data', () => {
    let user;

    beforeEach(() => {
      // Arrange
      user = new User('John', 'john@test.com', 25);
    });

    test('should return correct name', () => {
      // Act
      const result = user.getName();

      // Assert
      expect(result).toBe('John');
    });

    test('should return correct email', () => {
      // Act
      const result = user.getEmail();

      // Assert
      expect(result).toBe('john@test.com');
    });

    test('should return correct age', () => {
      // Act
      const result = user.getAge();

      // Assert
      expect(result).toBe(25);
    });
  });

  describe('when created with invalid data', () => {
    test('should throw error when name is empty', () => {
      // Arrange
      const create = () => new User('', 'a@b.com', 25);

      // Act & Assert
      expect(create).toThrow('Name required');
    });

    test('should throw error when name is only whitespace', () => {
      // Arrange
      const create = () => new User('   ', 'a@b.com', 25);

      // Act & Assert
      expect(create).toThrow('Name required');
    });

    test('should throw error when email is invalid', () => {
      // Arrange
      const create = () => new User('John', 'invalid', 25);

      // Act & Assert
      expect(create).toThrow('Invalid email');
    });

    test('should throw error when email is empty', () => {
      // Arrange
      const create = () => new User('John', '', 25);

      // Act & Assert
      expect(create).toThrow('Invalid email');
    });

    test('should throw error when age is negative', () => {
      // Arrange
      const create = () => new User('John', 'a@b.com', -1);

      // Act & Assert
      expect(create).toThrow('Invalid age');
    });

    test('should throw error when age exceeds 150', () => {
      // Arrange
      const create = () => new User('John', 'a@b.com', 200);

      // Act & Assert
      expect(create).toThrow('Invalid age');
    });
  });
});
