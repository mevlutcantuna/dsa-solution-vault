function isValid(s: string): boolean {
    let stack = [];
    let opens = ['{', '[', '(']
    let closes = ['}', ']', ')']
    let parentheses = {
        '}': '{',
        ']': '[',
        ')': '('
    }

    for (const char of s) {
        if (opens.includes(char)){
            stack.unshift(char)
        }else{
            if(stack[0] === parentheses[char]) stack.shift()
            else return false
        }
    }

    return !(stack.length > 0)
};