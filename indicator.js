function sma(data, period) {
  if (!Array.isArray(data) || data.length < period || period <= 0) {
    throw new Error('Invalid input for SMA');
  }
  const result = [];
  for (let i = period - 1; i < data.length; i++) {
    let sum = 0;
    for (let j = 0; j < period; j++) {
      sum += data[i - j];
    }
    result.push(sum / period);
  }
  return result;
}

function wma(data, period) {
  if (!Array.isArray(data) || data.length < period || period <= 0) {
    throw new Error('Invalid input for WMA');
  }
  const result = [];
  for (let i = period - 1; i < data.length; i++) {
    let sum = 0;
    let weightSum = 0;
    for (let j = 0; j < period; j++) {
      const weight = j + 1;
      sum += data[i - j] * weight;
      weightSum += weight;
    }
    result.push(sum / weightSum);
  }
  return result;
}

function calculateIndicator(closePrices, fastPeriod = 1, slowPeriod = 34, signalPeriod = 5) {
  const smaFast = sma(closePrices, fastPeriod);
  const smaSlow = sma(closePrices, slowPeriod);
  const buffer1 = [];
  const minLength = Math.min(smaFast.length, smaSlow.length);
  for (let i = 0; i < minLength; i++) {
    buffer1.push(smaFast[i] - smaSlow[i]);
  }
  const buffer2 = wma(buffer1, signalPeriod);
  const buySignals = [];
  const sellSignals = [];
  const minSignalLength = Math.min(buffer1.length, buffer2.length);
  for (let i = 1; i < minSignalLength; i++) {
    if (buffer1[i] > buffer2[i] && buffer1[i-1] < buffer2[i-1]) {
      buySignals.push(i);
    }
    if (buffer1[i] < buffer2[i] && buffer1[i-1] > buffer2[i-1]) {
      sellSignals.push(i);
    }
  }
  return { buySignals, sellSignals, buffer1, buffer2 };
}

module.exports = { sma, wma, calculateIndicator };