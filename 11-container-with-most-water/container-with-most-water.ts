function maxArea(height: number[]): number {
    let left = 0;
    let right = height.length - 1;
    let max = 0;

    while(left < right){
        const minHeight = Math.min(height[left], height[right]);
        const width = right - left;
        const area = minHeight * width;

        if(height[left] > height[right]){
            right--
        }else left++

        max = Math.max(area,max)
    }

    return max
};