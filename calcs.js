function mean(nums) {
     let arrayNums = nums["num"].split(",");
     let total = 0;
     for (let i = 0; i < arrayNums.length; i++) {
          total += Number(arrayNums[i]);
     }
     return total / arrayNums.length;
}
function median(nums) {
     let arrayNums = nums["num"].split(",");
     let sortedArrayNums = arrayNums.map(Number).sort((a, b) => a - b);

     if (arrayNums.length % 2 !== 0) {
          return sortedArrayNums[(arrayNums.length - 1) / 2];
     } else {
          const mid1 = sortedArrayNums[arrayNums.length / 2 - 1];
          const mid2 = sortedArrayNums[arrayNums.length / 2];
          return (mid1 + mid2) / 2;
     }
}
function mode(nums) {
     let arrayNums = nums["num"].split(",");
     let maxCount = 0;
     let modeResult = null;
     const numCountMap = arrayNums.reduce((acc, num) => {
          acc[num] = (acc[num] || 0) + 1;
          return acc;
     }, {});

     for (let num in numCountMap) {
          if (numCountMap[num] > maxCount) {
               maxCount = numCountMap[num];
               modeResult = num;
          }
     }
     return modeResult;
}

function checkNums(nums) {
     let arrayNums = nums["num"].split(",");
     for (let num of arrayNums) {
          if (!Number(num)) {
               return false;
          }
     }
     return true;
}

function all(nums) {
     return { response: { operation: "all", mean: mean(nums), median: median(nums), mode: mode(nums) } };
}

module.exports = { mean, median, mode, checkNums, all };
