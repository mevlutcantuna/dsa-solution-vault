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
            stack.unshift(char)
        }else{
            if(stack[0] === parentheses[char]) stack.shift()
            else return false
        }
    }

    return !(stack.length > 0)
};