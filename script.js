function whatIsInAName(collection, source) {
  // 1. Get all the property names (keys) from the source object
  const sourceKeys = Object.keys(source);

  // 2. Filter the main collection array
  return collection.filter((itemObj) => {
    // For each item in the collection, check if ALL source keys match
    return sourceKeys.every((key) => {
      // Check if the key exists AND the value matches the source's value
      return itemObj.hasOwnProperty(key) && itemObj[key] === source[key];
    });
  });
}

// Example 1: Original example from prompt
const result1 = whatIsInAName(
  [
    { first: 'Romeo', last: 'Montague' },
    { first: 'Mercutio', last: null },
    { first: 'Tybalt', last: 'Capulet' },
  ],
  { last: 'Capulet' },
);
console.log(result1);
// Output: [{ first: "Tybalt", last: "Capulet" }]

// Example 2: The test case from your console.log
const result2 = whatIsInAName(
  [
    { apple: 1, bat: 2 },
    { apple: 1 },
    { apple: 1, bat: 2, cookie: 2 },
    { bat: 2 },
  ],
  { apple: 1, bat: 2 },
);
console.log(result2);
// Output: [{ apple: 1, bat: 2 }, { apple: 1, bat: 2, cookie: 2 }]
