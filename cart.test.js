const { calculateTotal, applyDiscount } = require('./cart');

test('calculateTotal con [10, 20, 30] debe retornar 60', () => {
  expect(calculateTotal([10, 20, 30])).toBe(60);
});

test('calculateTotal con [5, 5] debe retornar 10', () => {
  expect(calculateTotal([5, 5])).toBe(10);
});

test('applyDiscount con 100 y 10 debe retornar 90', () => {
  expect(applyDiscount(100, 10)).toBe(90);
});

test('applyDiscount con 200 y 50 debe retornar 100', () => {
  expect(applyDiscount(200, 50)).toBe(100);
});

test('calculateTotal con [] debe retornar 0', () => {
  expect(calculateTotal([])).toBe(0);
});

test('calculateTotal con [42] debe retornar 42', () => {
  expect(calculateTotal([42])).toBe(42);
});