// 2-masala
// function findUniqueWords(str) {
//     let words = str.split(" ")
//     let unique = []
//     for (let word of words) {
//         if (!unique.includes(word)) {
//             unique.push(word)
//         }
//     }
//     return unique
// }
// let str = "apple banana apple orange banana orange grape"
// console.log(findUniqueWords(str));

// 3-masala
// function findLongestWord(words) {
//     let longest = ""
//     for (let word of words) {
//         if (word.length > longest.length) {
//             longest = word
//         }
//     }
//     return longest
// }
// let words = ["apple", "banana", "grapefruit", "kiwi"]
// console.log(findLongestWord(words));

// 4-masala
// function multiString(str, n) {
//     let result = []
//     for (let i = 0; i < n; i++) {
//         result += str
//     }
//     return result
// }
// console.log(multiString("salom", 3));

// 5-masala
// function findCommonElements(str1, str2) {
//     let common = []
//     for (let el of arr1) {
//         if (arr2.includes(el) && !common.includes(el)) {
//             common.push(el)
//         }
//     }
//     return common
// }
// let arr1 = [1, 2, 3, 4, 5]
// let arr2 = [4, 5, 6, 7, 8]
// console.log(findCommonElements(arr1, arr2));

// 1-masala
// function rearrange(arr) {
//     let sorted = [...arr].sort((a, b) => a - b)
//     let result = []
//     let left = 0
//     let right = sorted.length - 1
//     while (left <= right) {
//         if (left !== right) {
//             result.push(sorted[right])
//             result.push(sorted[left])
//         }
//         left++;
//         right--;

//     }
//     return result
// }
// let arr = [3, 1, 4, 1, 5, 9, 2]
// console.log(rearrange(arr));