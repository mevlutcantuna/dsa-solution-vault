function threeSum(nums: number[]): number[][] {
    nums.sort((a, b) => a - b);

    let result: number[][] = [];

    for (let i = 0; i < nums.length; i++) {
        if(i > 0 && nums[i] === nums[i - 1]) continue;
        let left = i + 1;
        let right = nums.length - 1;

        while (left < right) {
            const total = nums[left] + nums[i] + nums[right];

            if (total === 0) {
                result.push([nums[i], nums[left], nums[right]])
                left++
                right--

                while (nums[left] === nums[left - 1]) left++
                while (nums[right] === nums[right + 1]) right--

            } else if (total > 0) {
                right--
                while (nums[right] === nums[right + 1]) right--
            } else {
                left++
                while (nums[left] === nums[left - 1]) left++
            }
        }
    }

    return result;
};