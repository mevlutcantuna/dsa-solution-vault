function searchMatrix(matrix: number[][], target: number): boolean {
    const COUNT_OF_COLS = matrix[0].length;

    let top = 0;
    let bottom = matrix.length - 1;

    // find proper row
    while (top <= bottom) {
        const mid = Math.floor((top + bottom) / 2);

        if (mid < 0) return false

        if (target >= matrix[mid][0] && target <= matrix[mid][COUNT_OF_COLS - 1]) {
            // proper row
            let left = 0;
            let right = COUNT_OF_COLS - 1;

            while (left <= right) {
                const row = matrix[mid]
                const insideMid = Math.floor((left + right) / 2);

                if (row[insideMid] === target) return true
                else if (row[insideMid] < target) {
                    left = insideMid + 1;
                }
                else {
                    right = insideMid - 1;
                }
            }

            return false
        } else if (target < matrix[mid][0]) {
            bottom = mid - 1
        } else {
            top = mid + 1
        }
    }

    return false
}