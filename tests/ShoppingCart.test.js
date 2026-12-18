const ShoppingCart = require('../src/ShoppingCart');

describe('ShoppingCart', () => {
  let cart;

  beforeEach(() => {
    // Arrange (setup bersama): keranjang baru untuk setiap test
    cart = new ShoppingCart();
  });

  // ===== addItem =====
  describe('addItem', () => {
    test('should add item when valid item given', () => {
      // Arrange
      const item = { name: 'Book', price: 50000 };

      // Act
      cart.addItem(item);

      // Assert
      expect(cart.items).toHaveLength(1);
      expect(cart.items[0].name).toBe('Book');
    });

    test('should set default quantity to 1 when quantity not given', () => {
      // Arrange
      const item = { name: 'Book', price: 50000 };

      // Act
      cart.addItem(item);

      // Assert
      expect(cart.items[0].quantity).toBe(1);
    });

    test('should increment quantity when same item added twice', () => {
      // Arrange
      const item = { name: 'Book', price: 50000 };

      // Act
      cart.addItem(item);
      cart.addItem(item);

      // Assert
      expect(cart.items).toHaveLength(1);
      expect(cart.items[0].quantity).toBe(2);
    });

    test('should throw error when item has no name', () => {
      // Arrange
      const invalidItem = { price: 1000 };

      // Act & Assert
      expect(() => cart.addItem(invalidItem)).toThrow('Invalid item');
    });

    test('should throw error when item is null', () => {
      // Arrange
      const invalidItem = null;

      // Act & Assert
      expect(() => cart.addItem(invalidItem)).toThrow('Invalid item');
    });

    test('should throw error when item has no price', () => {
      // Arrange
      const invalidItem = { name: 'Book' };

      // Act & Assert
      expect(() => cart.addItem(invalidItem)).toThrow('Invalid item');
    });

    test('should throw error when price is negative', () => {
      // Arrange
      const invalidItem = { name: 'X', price: -1 };

      // Act & Assert
      expect(() => cart.addItem(invalidItem)).toThrow(
        'Price cannot be negative'
      );
    });
  });

  // ===== removeItem =====
  describe('removeItem', () => {
    test('should remove item when existing item name given', () => {
      // Arrange
      cart.addItem({ name: 'Book', price: 50000 });

      // Act
      cart.removeItem('Book');

      // Assert
      expect(cart.items).toHaveLength(0);
    });

    test('should throw error when removing non-existent item', () => {
      // Arrange
      const nameNotInCart = 'Ghost';

      // Act & Assert
      expect(() => cart.removeItem(nameNotInCart)).toThrow('Item not found');
    });
  });

  // ===== calculateSubtotal =====
  describe('calculateSubtotal', () => {
    test('should return 0 when cart is empty', () => {
      // Act
      const result = cart.calculateSubtotal();

      // Assert
      expect(result).toBe(0);
    });

    test('should sum price times quantity when multiple items exist', () => {
      // Arrange
      cart.addItem({ name: 'Book', price: 50000, quantity: 2 });
      cart.addItem({ name: 'Pen', price: 10000 });

      // Act
      const result = cart.calculateSubtotal();

      // Assert
      expect(result).toBe(110000);
    });
  });

  // ===== calculateTotal =====
  describe('calculateTotal', () => {
    test('should return subtotal when no discount and no tax', () => {
      // Arrange
      cart.addItem({ name: 'Book', price: 100000 });

      // Act
      const result = cart.calculateTotal();

      // Assert
      expect(result).toBe(100000);
    });

    test('should apply discount correctly when discount rate given', () => {
      // Arrange
      cart.addItem({ name: 'Book', price: 100000 });

      // Act
      const result = cart.calculateTotal(0.1);

      // Assert
      expect(result).toBe(90000);
    });

    test('should apply discount then tax when both rates given', () => {
      // Arrange
      cart.addItem({ name: 'Book', price: 100000 });

      // Act (100000 * 0.9 = 90000, lalu * 1.11 = 99900)
      const result = cart.calculateTotal(0.1, 0.11);

      // Assert
      expect(result).toBe(99900);
    });

    test('should throw error when discount out of range', () => {
      // Arrange
      const invalidDiscount = 1.5;

      // Act & Assert
      expect(() => cart.calculateTotal(invalidDiscount)).toThrow(
        'Invalid discount rate'
      );
    });

    test('should throw error when tax is negative', () => {
      // Arrange
      const invalidTax = -0.1;

      // Act & Assert
      expect(() => cart.calculateTotal(0, invalidTax)).toThrow(
        'Invalid tax rate'
      );
    });

    test('should throw error when tax exceeds 1', () => {
      // Arrange
      const invalidTax = 1.5;

      // Act & Assert
      expect(() => cart.calculateTotal(0, invalidTax)).toThrow(
        'Invalid tax rate'
      );
    });
  });

  // ===== getItemCount =====
  describe('getItemCount', () => {
    test('should return 0 when cart is empty', () => {
      // Act
      const result = cart.getItemCount();

      // Assert
      expect(result).toBe(0);
    });

    test('should sum all quantities when multiple items exist', () => {
      // Arrange
      cart.addItem({ name: 'A', price: 1, quantity: 3 });
      cart.addItem({ name: 'B', price: 1, quantity: 2 });

      // Act
      const result = cart.getItemCount();

      // Assert
      expect(result).toBe(5);
    });
  });

  // ===== clear =====
  describe('clear', () => {
    test('should empty the cart when cart has items', () => {
      // Arrange
      cart.addItem({ name: 'A', price: 1 });

      // Act
      cart.clear();

      // Assert
      expect(cart.items).toHaveLength(0);
    });
  });
});
