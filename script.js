const printNumberAscendingInput = document.querySelector(
  '.print-number-ascending',
)
const printNumberAscendingOutput = document.querySelector(
  '.print-number-ascending-output',
)
const printNumberDescendingInput = document.querySelector(
  '.print-number-descending',
)
const printNumberDescendingOutput = document.querySelector(
  '.print-number-descending-output',
)
const factorialNumberInput = document.querySelector('.factorial-number')
const factorialNumberOutput = document.querySelector('.factorial-number-output')
const sumNaturalNumberInput = document.querySelector('.sum-natural-number')
const sumNaturalNumberOutput = document.querySelector(
  '.sum-natural-number-output',
)
const calculatePowerInput = document.querySelector('.calculate-power')
const calculatePower2Input = document.querySelector('.calculate-power-2')
const calculatePowerOutput = document.querySelector('.calculate-power-output')
const sumOfDigitsInput = document.querySelector('.sumOfDigits')
const sumOfDigitsOutput = document.querySelector('.sumOfDigits-output')
const reverseNumberInput = document.querySelector('.reverse-number')
const reverseNumberOutput = document.querySelector('.reverse-number-output')
const productOfNumberInput = document.querySelector('.product-of-number')
const productOfNumberOutput = document.querySelector(
  '.product-of-number-output',
)
const palindromeNumberInput = document.querySelector('.palindrome-number')
const palindromeNumberOutput = document.querySelector(
  '.palindrome-number-output',
)
const countZeroInput = document.querySelector('.count-zero')
const countZeroOutput = document.querySelector('.count-zero-output')
const betweenNumberInput = document.querySelector('.number-between')
const betweenNumber2Input = document.querySelector('.number-between-2')
const betweenNumberOutput = document.querySelector('.number-between-output')
const evenNumberInput = document.querySelector('.sum-even-number')
const evenNumberOutput = document.querySelector('.sum-even-number-output')

function printNumberAscending(input) {
  const num = Number(input)
  let result = ''

  function recursiveBuild(n) {
    if (n === 0) return
    if (/^([1-9][0-9]*(\.[0-9]+)?|\.[0-9]+)$/.test(num)) {
      recursiveBuild(n - 1)
      result += n + ' '
    }
  }
  recursiveBuild(num)
  printNumberAscendingOutput.innerHTML = result.trim()
}

printNumberAscendingInput.addEventListener('input', (e) => {
  printNumberAscending(e.target.value)
})

function printNumberDescending(input) {
  const num = Number(input)
  if (!Number.isInteger(num) || num <= 0) {
    printNumberDescendingOutput.innerHTML = 'Please enter a positive number'
    return
  }
  let result = ''

  function recursiveBuild(n) {
    if (n === 0) return
    result += n + ' '
    recursiveBuild(n - 1)
  }
  recursiveBuild(num)
  printNumberDescendingOutput.innerHTML = result.trim()
}

printNumberDescendingInput.addEventListener('input', (e) => {
  printNumberDescending(e.target.value)
})

function factorialNumber(input) {
  const num = Number(input)
  if (!Number.isInteger(num) || num <= 0) {
    factorialNumberOutput.innerHTML = 'Please enter a positive number'
    return
  }
  let result = 1

  function recursiveBuild(n) {
    if (n === 0) return
    result *= n
    recursiveBuild(n - 1)
  }
  recursiveBuild(num)
  factorialNumberOutput.innerHTML = result
}

factorialNumberInput.addEventListener('input', (e) => {
  factorialNumber(e.target.value)
})

function sumNaturalNumber(input) {
  const num = Number(input)
  if (!Number.isInteger(num) || num <= 0) {
    sumNaturalNumberOutput.innerHTML = 'Please enter a positive number'
    return
  }
  let result = 0

  function recursiveBuild(n) {
    if (n === 0) return
    result += n
    recursiveBuild(n - 1)
  }
  recursiveBuild(num)
  sumNaturalNumberOutput.innerHTML = result
}

sumNaturalNumberInput.addEventListener('input', (e) => {
  sumNaturalNumber(e.target.value)
})

function calculatePower(input, P) {
  const num = Number(input)
  const power = Number(P)

  if (
    !Number.isInteger(num) ||
    num <= 0 ||
    !Number.isInteger(power) ||
    power <= 0 ||
    !num ||
    !power
  ) {
    calculatePowerOutput.innerHTML = ''
    return
  }

  function recursiveBuild(n, p) {
    if (p === 0) return 1
    return n * recursiveBuild(n, p - 1)
  }

  const result = recursiveBuild(num, power)
  calculatePowerOutput.innerHTML = result
}

calculatePowerInput.addEventListener('input', () => {
  calculatePower(calculatePowerInput.value, calculatePower2Input.value)
})
calculatePower2Input.addEventListener('input', () => {
  calculatePower(calculatePowerInput.value, calculatePower2Input.value)
})

function sumOfDigits(input) {
  const num = parseInt(input.trim())
  if (!Number(num)) {
    sumOfDigitsOutput.innerText = 'Please enter a Number'
    return
  }
  let result = 0
  function recursiveBuild(n) {
    if (n === 0) return 0
    return (n % 10) + recursiveBuild(Math.floor(n / 10))
  }
  result = recursiveBuild(num)
  sumOfDigitsOutput.innerText = result
}

sumOfDigitsInput.addEventListener('input', (e) => {
  sumOfDigits(e.target.value)
})

function reverseNumber(input) {
  const num = parseInt(input.trim())
  if (!Number(num)) {
    sumOfDigitsOutput.innerText = 'Please enter a Number'
    return
  }

  let result = 0
  function recursiveBuild(n, rev = 0) {
    if (n === 0) return rev
    return recursiveBuild(Math.floor(n / 10), rev * 10 + (n % 10))
  }
  result = recursiveBuild(num)
  reverseNumberOutput.innerText = result
}

reverseNumberInput.addEventListener('input', (e) => {
  reverseNumber(e.target.value)
})

function numberProduct(input) {
  const num = parseInt(input.trim())
  if (!Number(num)) {
    productOfNumberOutput.innerText = 'Please enter a Number'
    return
  }
  let result

  function recursiveBuild(n) {
    if (n === 0) return 1
    return recursiveBuild(Math.floor(n / 10)) * (n % 10)
  }
  result = recursiveBuild(num)
  productOfNumberOutput.innerText = result
}

productOfNumberInput.addEventListener('input', (e) => {
  numberProduct(e.target.value)
})

function checkPalindromeNum(input) {
  const num = parseInt(input.trim())
  if (!Number(num)) {
    palindromeNumberOutput.innerText = 'Please enter a Number'
    return
  }
  let result

  function recursiveBuild(n, rev = 0) {
    if (n === 0) return rev
    return recursiveBuild(Math.floor(n / 10), rev * 10 + (n % 10))
  }
  result = recursiveBuild(num) === num
  palindromeNumberOutput.innerText = result ? 'Palindrome' : 'Not Palindrome'
}

palindromeNumberInput.addEventListener('input', (e) => {
  checkPalindromeNum(e.target.value)
})

function countZero(input) {
  const num = parseInt(input.trim())
  if (!Number(num)) {
    countZeroOutput.innerText = 'Please enter a Number'
    return
  }
  let result

  function recursiveBuild(n) {
    if (n === 0) return 0
    let count = n % 10 === 0 ? 1 : 0
    return count + recursiveBuild(Math.floor(n / 10))
  }
  result = recursiveBuild(num)
  countZeroOutput.innerText = result
}

countZeroInput.addEventListener('input', (e) => {
  countZero(e.target.value)
})

function betweenNumbers(input, input2) {
  const num = parseInt(input.trim())
  const num2 = parseInt(input2.trim())
  if (!Number(num) || !Number(num2)) {
    betweenNumberOutput.innerText = 'Please enter a Number'
    return
  }
  let result = ''
  function recursiveBuild(start, end) {
    if (start + 1 >= end) return
    result += start + 1 + " "
    recursiveBuild(start + 1, end)
  }
  recursiveBuild(num, num2)
  betweenNumberOutput.innerText = result
}

betweenNumberInput.addEventListener('input', () => {
  betweenNumbers(betweenNumberInput.value, betweenNumber2Input.value)
})
betweenNumber2Input.addEventListener('input', () => {
  betweenNumbers(betweenNumberInput.value, betweenNumber2Input.value)
})

function evenNumber (input){
    const num = parseInt(input.trim())
  if (!Number(num)) {
    evenNumberOutput.innerText = 'Please enter a Number'
    return
  }
 
  function recursiveBuild(n) {
    if(n === 0) return 0
    return (n % 2 === 0 ? n : 0) + recursiveBuild(n - 1)
  }
   let result = recursiveBuild(num)
   evenNumberOutput.innerText = result
}

evenNumberInput.addEventListener('input',(e) => {
  evenNumber(e.target.value)
})
