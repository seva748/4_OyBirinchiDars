// CodingJS 
// 1 vazifa
function sumDouble(a, b){
  let sum = a + b;
  if (a === b) {
    return sum * 2;
  }
  return sum;
}
// 2 vazifa
// Warmup-1 -- nearHundred
function nearHundred(n) {
  return Math.abs(100 - n) <= 10 || Math.abs(200 - n) <= 10;
}
// 3 vazifa
// Warmup-1 -- posNeg
function posNeg(a, b, negative) {
  if (negative) {
    return a < 0 && b < 0;
  }
  return (a < 0 && b > 0) || (a > 0 && b < 0);
}
//  4 vazifa
// Warmup-1 -- notString
function notString(str) {
  if (str.startsWith("not")) {
    return str;
  }
  return "not " + str;
}
//  5 vazifa
// Warmup-1 -- or35
function or35(n) {
  return n % 3 === 0 || n % 5 === 0;
}
//  6 vazifa
// Warmup-1 -- icyHot
function icyHot(temp1, temp2) {
  return (temp1 < 0 && temp2 > 100) || (temp2 < 0 && temp1 > 100);
}
