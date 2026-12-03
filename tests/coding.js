function reverseString(str) {
    return str.split('').reverse().join('');
}

const input = "Playwright";

console.log("Original string:", input);
console.log("Reversed string:", reverseString(input));

function reverseSring(str) {
    let res = '';
    for (let i = str.length - 1; i >= 0; i--) {
        res += str[i];
    }
    return res;
}

const input2 = "codingSnippets";

console.log("Original string:", input2);
console.log("Reversed string:", reverseSring(input2));
