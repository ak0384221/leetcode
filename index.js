// Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.
// You may assume that each input would have exactly one solution, and you may not use the same element twice.
// You can return the answer in any order.
// Example 1:
// Input: nums = [2,7,11,15], target = 9
// Output: [0,1]
// Explanation: Because nums[0] + nums[1] == 9, we return [0, 1].
// Example 2:
// Input: nums = [3,2,4], target = 6
// Output: [1,2]
// Example 3:
// Input: nums = [3,3], target = 6
// Output: [0,1]

// function twoSum(array, target) {
//   let length = array.length;
//   let victimsIndex;
//   let baseNumber;
//   let baseNumberIndex;
//   let victimsNumber;
//   let notFound = false;

//   for (let i = 0; i < length; i++) {
//     if (array[i] > target) continue;
//     let victim = target - array[i];
//     let vicIndex = array.indexOf(victim, i + 1);

//     if (vicIndex > 0) {
//       notFound = false;
//       baseNumber = array[i];
//       baseNumberIndex = i;
//       victimsIndex = vicIndex;
//       victimsNumber = victim;
//     } else {
//       notFound = true;
//     }
//   }
//   if (notFound === "true") {
//     return notFound;
//   } else {
//     return [baseNumber, baseNumberIndex, victimsNumber, victimsIndex];
//   }
// }

function twoSum(nums, target) {
  let baseNumberIndex;
  let victimsIndex;
  let notFound = true;
  const store = {};
  const numsLength = nums.length;

  for (let i = 0; i < numsLength; i++) {
    let victim = target - nums[i];
    if (victim in store) {
      notFound = false;
      victimsIndex = store[victim];
      baseNumberIndex = i;
      break;
    } else {
      store[nums[i]] = i;
    }
  }
  if (notFound) {
    return [];
  } else {
    return [baseNumberIndex, victimsIndex];
  }
}

function containsDuplicate(nums) {
  const arrayLength = nums.length;
  const store = new Set();
  let duplicates = false;
  for (let i = 0; i < arrayLength; i++) {
    if (store.has(nums[i])) {
      duplicates = true;
      break;
    } else {
      store.add(nums[i]);
    }
  }

  return duplicates;
}

function containsDuplicateII(nums, k) {
  const store = {};
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] in store) {
      if (Math.abs(i - store[nums[i]]) <= k) {
        return true;
      }
    }
    store[nums[i]] = i;
  }
  return false;
}

function validAnagram(s, t) {
  if (s.length !== t.length) return false;
  const store = {};
  for (let i = 0; i < s.length; i++) {
    if (s[i] in store) {
      store[s[i]] += 1;
    } else {
      store[s[i]] = 1;
    }
  }

  for (let i = 0; i < t.length; i++) {
    if (t[i] in store) {
      store[t[i]] = store[t[i]] - 1;
      if (store[t[i]] < 0) return false;
    } else {
      return false;
    }
  }
  return true;
}

console.log(validAnagram("ayan", "ayan"));
