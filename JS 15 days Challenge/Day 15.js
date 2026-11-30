// Chapter 15: Destructuring
//
// Five tasks, one function each. Write each function in place
// of its throw line, then press Check. The queue below is
// sample data you can try your functions on.

export const queue = ['Ravi', 'Anjali', 'Meera', 'Arjun', 'Priya'];

// Task 1: now serving, next, and everyone else
//
// Return an object with three keys: now (the first name in the
// queue), next (the second) and rest (a new array of everyone
// after those two, in queue order).
//
//   Export:   callQueue(list)
//   Returns:  { now, next, rest }
//   Example:  callQueue(queue) gives
//             { now: 'Ravi', next: 'Anjali',
//               rest: ['Meera', 'Arjun', 'Priya'] }
//   Edge:     callQueue(['Meera']) gives
//             { now: 'Meera', next: undefined, rest: [] }, and
//             callQueue([]) gives
//             { now: undefined, next: undefined, rest: [] }
//
// Careful: rest is always an array, never undefined. Do not
// change the queue you are given (the check passes a frozen
// one).
//
// Stuck? Press "What do I do next?" under this task. Write
// your code in place of the throw line.
export function callQueue(list) {
  const [now, next, ...rest] = list;
  return { now, next, rest };
}

// Task 2: one line per order, one cup by default
//
// The order has a customer, an item, a price and maybe a qty.
// Return the receipt line: the customer, ': ', the qty, ' x ',
// the item, ' = ₹', then qty times price. A missing qty, or a
// qty that is undefined, means one cup.
//
//   Export:   receiptLine(order)
//   Returns:  a string
//   Example:  receiptLine({ customer: 'Ravi',
//               item: 'Masala chai', qty: 2, price: 40 })
//             gives 'Ravi: 2 x Masala chai = ₹80'
//   Edge:     receiptLine({ customer: 'Meera',
//               item: 'Parle-G', price: 10 })
//             gives 'Meera: 1 x Parle-G = ₹10'
//
// Stuck? Press "What do I do next?" under this task. Write
// your code in place of the throw line.
export function receiptLine(order) {
 const { customer, item, price, qty = 1 } = order;
  return `${customer}: ${qty} x ${item} = ₹${qty * price}`;

  /*
    const {customer, item, qty=1, price} = order;
  return `${customer}: ${qty} x ${item} = ₹${qty*price}`;
  */
}

// Task 3: the area from deep inside an order
//
// The order has a customer with a name and maybe an address,
// and the address may have an area. Return the name, a comma
// and a space, then the area. With no address, or no area in
// it, the area is 'Indiranagar', where the stall is.
//
//   Export:   deliveryArea(order)
//   Returns:  a string
//   Example:  deliveryArea({ id: 1, customer: { name: 'Anjali',
//               address: { area: 'Koramangala' } } })
//             gives 'Anjali, Koramangala'
//   Edge:     deliveryArea({ id: 2,
//               customer: { name: 'Ravi' } })
//             gives 'Ravi, Indiranagar', and so does an address
//             with a city but no area
//
// Careful: taking apart a missing address throws an error.
//
// Stuck? Press "What do I do next?" under this task. Write
// your code in place of the throw line.
export function deliveryArea(order) {
  const { customer: { name, address: { area = 'Indiranagar' } = {} } } = order;
  return `${name}, ${area}`;
}

// Task 4 (interview question): two places swapped on a new
// array
//
// Return a new array with the items at positions i and j
// swapped, and everything else where it was.
//
//   Export:   swapPlaces(list, i, j)
//   Returns:  a new array
//   Example:  swapPlaces(['Ravi', 'Anjali', 'Meera'], 0, 2)
//             gives ['Meera', 'Anjali', 'Ravi']
//   Edge:     swapping a position with itself gives an
//             unchanged copy
//
// Careful: the result is always a new array, and the list you
// are given must not change (the check passes a frozen one).
//
// The interviewer will ask: how do you swap two values without
// a temporary variable?
//
// Stuck? Press "What do I do next?" under this task. Write
// your code in place of the throw line.
export function swapPlaces(list, i, j) {
  const result = [...list];
  [result[i], result[j]] = [result[j], result[i]];
  return result;
}

// Task 5: an order from named options with defaults
//
// Take one options object. Every option has a default: item
// 'Masala chai', qty 1, size 'regular', sugar 'normal'. Return
// a new object with exactly those four keys, each taken from
// the options or its default. Any other key is left out.
//
//   Export:   makeOrder(options)
//   Returns:  { item, qty, size, sugar }
//   Example:  makeOrder({ qty: 2, sugar: 'less' }) gives
//             { item: 'Masala chai', qty: 2, size: 'regular',
//               sugar: 'less' }
//   Edge:     makeOrder() and makeOrder({}) give all four
//             defaults, and an option holding undefined gets
//             its default
//
// Careful: calling with no argument at all must work. The
// options object is neither changed nor returned.
//
// Stuck? Press "What do I do next?" under this task. Write
// your code in place of the throw line.
export function makeOrder(options) {
  const { item = 'Masala chai', qty = 1, size = 'regular', sugar = 'normal' } = options || {};
  return { item, qty, size, sugar };
}
