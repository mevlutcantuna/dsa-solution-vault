function isValid(s: string): boolean {
    let stack: string[] = [];
    let parentheses = {
        '}': '{',
        ']': '[',
        ')': '('
    }

    for(let i = 0; i < s.length; i++){
        if(s[i] === "{" || s[i] === "[" || s[i] === "("){
            stack.push(s[i])
        }else if(stack.length > 0 && stack[stack.length - 1] === parentheses[s[i]]){
            stack.pop()
        }else return false
    }

    return !(stack.length > 0)
};