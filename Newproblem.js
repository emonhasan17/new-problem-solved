// Problem 1: Reverse a String

function reverse(word) {
    return word.split('').reverse().join('')
}

const word = 'hello'
const result = reverse(word)
// console.log(result)


// Problem 2: Count Vowels in a String

function isVowel(vowel) {
    const realVowel = "aeiouAEIOU"
    let count = 0
    for (const v of vowel) {
        if (realVowel.includes(v)) {
            count = count + 1
        }
    }
    return count

}
const result1 = isVowel("programming")
// console.log(result1)

// Problem 3: Check for Palindrome

function Palindrome(words) {
    const isPlaindrome = words.split("").reverse().join("")

    if (isPlaindrome === words) {
        return true
    }
    else {
        return false
    }
}

const result2 = Palindrome("madam")
// console.log(result2)



// Problem 4: Find the Maximum Number
function maximum(maxNum) {
    let large = maxNum[0]
    for (const max of maxNum) {
        if (max > large) {
            large = max
        }
    }
    return large

}

const result3 = maximum([5, 1, 9, 3])
// console.log(result3)


// Problem 5: Remove Duplicates from an Array

function removeDuplicate(copy) {
    const updateArray = []

    for (const paste of copy) {
        if (!updateArray.includes(paste)) {
            updateArray.push(paste)
        }
    }
    return updateArray

}

const result4 = removeDuplicate([1, 2, 2, 3, 4, 4])
// console.log(result4)


// Problem 6: Sum of All Numbers in an Array

function sum(plus) {
    let number = 0
    for (const add of plus) {
        number += add
    }
    return number

}

const result5 = sum([1, 2, 3, 4])
// console.log(result5)

// Problem 7: Find Even Numbers in an Array

function evenNumber(num) {
    let count = []
    for (const n of num) {
        if (n % 2 === 0) {
            count.push(n)
        }
    }
    return count

}

const result6 = evenNumber([1, 2, 3, 4, 5, 6])
// console.log(result6)


// Problem 8: Capitalize First Letter of Each Word

function capital(word) {

    const letter = word.split(" ").map(w => w[0].toUpperCase() + w.slice(1).toLowerCase()).join(" ")
    return letter


}

const result7 = capital("hello world")
// console.log(result7)


// Problem 9: Find the Factorial of a Number

function factNum(number) {
    let fact = 1
    for (let i = 1; i <= number; i++) {
        fact *= i
    }
    return fact

}

const result8 = factNum(5)
// console.log(result8)

// Problem 10: PingPong Challenge

function printNumbers() {
    for (let i = 1; i <= 20; i++) {

        if (i % 3 === 0 || i % 5 === 0) {

            if(i % 3 === 0 && i % 5 === 0){
                console.log('PingPong')
            }

            else if (i % 3 === 0) {
                console.log('Ping')
                
            }

            else if (i % 5 === 0) {
                console.log('Pong')

            }
            

        }
        else {
            console.log(i)
        }
    }
}

printNumbers()
