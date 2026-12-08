class MinStack {
    stack: { value: number, min: number }[];
    min: number | null;

    constructor() {
        this.stack = []
        this.min = null;
    }

    push(value: number): void {
        const min = (this.min !== null && (this.min < value)) ? this.min : value;
        this.stack.unshift({ value, min })
        this.min = min
    }

    pop(): void {
        this.min = this.stack[1]?.min ?? null
        this.stack.shift()
    }

    top(): number {
        return this.stack[0].value
    }

    getMin(): number {
        return this.min;
    }
}

/**
 * Your MinStack object will be instantiated and called as such:
 * var obj = new MinStack()
 * obj.push(value)
 * obj.pop()
 * var param_3 = obj.top()
 * var param_4 = obj.getMin()
 */