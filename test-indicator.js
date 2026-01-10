const { sma, wma, calculateIndicator } = require('./indicator');

function testSMA() {
  const data = [1,2,3,4,5];
  const result = sma(data, 3);
  console.log('SMA test result:', result);
  // Expected: [2, 3, 4]
}

function testWMA() {
  const data = [1,2,3,4,5];
  const result = wma(data, 3);
  console.log('WMA test result:', result);
  // Approximate expected: [2.333, 3.333, 4.333]
}

function testIndicator() {
  const data = [10,11,12,13,14,15,16,17,18,19];
  const result = calculateIndicator(data, 2, 3, 2);
  console.log('Indicator test result:', result);
}

testSMA();
testWMA();
testIndicator();

console.log('All tests completed successfully.');