const longestBitonicSubarray = (arr) => {
  let n = arr.length;

  if (n === 0) return 0;

  let inc = new Array(n).fill(1);
  let dec = new Array(n).fill(1);

  for (let i = 1; i < n; i++) {
    if (arr[i] > arr[i - 1]) {
      inc[i] = inc[i - 1] + 1;
    }
  }
  for (let i = n - 2; i >= 0; i--) {
    if (arr[i] > arr[i + 1]) {
      dec[i] = dec[i + 1] + 1;
    }
  }
  let maxLength = 0;
  for (let i = 0; i < n; i++) {
    maxLength = Math.max(maxLength, inc[i] + dec[i] - 1);
  }
  return maxLength;
};
let arr = [1, 3, 5, 4, 2, 6, 3, 2];
console.log("Length of Longest Bitonic Subarray:", longestBitonicSubarray(arr));

// 19.Replace each element of array with product of every other element without using / operator

const productArray = (arr) => {
  let n = arr.length;
  let result = new Array(n).fill(1);

  let prefix = 1;
  for (let i = 0; i < n; i++) {
    result[i] = prefix;
    prefix *= arr[i];
  }

  let suffix = 1;
  for (let i = n - 1; i >= 0; i--) {
    result[i] *= suffix;
    suffix *= arr[i];
  }
  return result;
};
console.log(productArray([1, 2, 3, 4])); // [24, 12, 8, 6]
console.log(productArray([2, 3, 4, 5])); // [60, 40, 30, 24]

// 18.Move all zeros present in the array to the end

const zerosAtEnd = (arr) => {
  let n = arr.length;
  let result = [];

  for (let i = 0; i < n; i++) {
    if (arr[i] !== 0) {
      result.push(arr[i]);
    }
  }
  for (let i = 0; i < n - result.length; i++) {
    result.push(0);
  }
  return result;
};
console.log(zerosAtEnd([0, 0, 0, 4, 0, 3]));

// 17.Find majority element in an array (Boyer–Moore majority vote algorithm)

const majorityElement = (arr) => {
  let n = arr.length;

  for (let i = 0; i < n; i++) {
    let count = 0;
    for (let j = 0; j < n; j++) {
      if (arr[i] === arr[j]) {
        count++;
      }
    }
    if (count > Math.floor(n / 2)) return arr[i];
  }
  return null;
};
console.log(
  majorityElement([2, 2, 1, 1, 1, 1, 1, 2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 2])
); // 2

const majorityUsingHash = (arr) => {
  let n = arr.length;
  let freq = {};

  for (let i = 0; i < n; i++) {
    freq[arr[i]] = (freq[arr[i]] || 0) + 1;
  }
  for (let key in freq) {
    if (freq[key] > Math.floor(n / 2)) return Number(key);
  }
  return null;
};
console.log(majorityUsingHash([2, 3, 4, 2, 2]));

// Learning hash map

let arr1 = [2, 3, 4, 1, 2, , 34, , 5, 6];
let freq = {};
for (let i = 0; i < arr.length; i++) {
  freq[arr[i]] = (freq[arr[i]] || 0) + 1;
}
console.log(freq);

// equilibrium index

const findEquiliriumIndex = (arr) => {
  let totalSum = arr.reduce((acc, i) => acc + i, 0);
  let leftSum = 0;

  for (let i = 0; i < arr.length; i++) {
    let rightSum = totalSum - leftSum - arr[i];
    if (rightSum === leftSum) {
      return i;
    }
    leftSum += arr[i];
  }
  return -1;
};
console.log(findEquiliriumIndex([2, 3, 4, 3, 2]));

const maximumPro = (arr) => {
  let n = arr.length;
  // let product=1;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      if (arr[i] < arr[j]) {
        let temp = arr[j];
        arr[j] = arr[i];
        arr[i] = temp;
      }
    }
  }
  let product1 = arr[n - 1] * arr[n - 2];
  let product2 = arr[0] * arr[1];
  return Math.max(product1, product2);
};
console.log(maximumPro([-1, 4, 9, 2, 3, 4, 5, -2]));

// .Find maximum product of two integers in an array

const findProduct = (arr) => {
  let max1 = Number.MIN_SAFE_INTEGER;
  let max2 = Number.MIN_SAFE_INTEGER;
  let min1 = Number.MAX_SAFE_INTEGER;
  let min2 = Number.MAX_SAFE_INTEGER;

  for (let i = 0; i < arr.length; i++) {
    const num = arr[i];

    if (num > max1) {
      max2 = max1;
      max1 = num;
    } else if (num > max2) {
      max2 = num;
    }

    if (num < min1) {
      min2 = min1;
      min1 = num;
    } else if (num < min2) {
      min2 = num;
    }
  }
  return Math.max(min1 * min2, max1 * max2);
};
console.log(findProduct([1, 4, 2, 5, 7, 9, -3, 0]));

// Reverse a string

const reverseStr = (str) => {
  //  return str.split('').reverse().join('')
  let revese = "";
  for (let i = str.length - 1; i >= 0; i--) {
    revese += str[i];
  }
  return revese;
};
console.log(reverseStr("demo"));

// 3. Find the First Non-Repeated Character

const charCount = (str) => {
  let char = {};
  for (let item of str) {
    char[item] = (char[item] || 0) + 1;
  }
  // return char
  for (let i of str) {
    if (char[i] === 1) {
      return i;
    }
  }
};
console.log(charCount("kiran"));
