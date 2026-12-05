function isValid(s: string): boolean {
    let stack = [];
    let opens = ['{', '[', '(']
    let parentheses = {
        '}': '{',
        ']': '[',
        ')': '('
    }

    for (const char of s) {
        if (char === '{' || char === '[' ||char === '('){
            stack.push(char)
        }else if (stack.pop() !== parentheses[char]) {
            return false;
        }
    }

    return !(stack.length > 0)
};