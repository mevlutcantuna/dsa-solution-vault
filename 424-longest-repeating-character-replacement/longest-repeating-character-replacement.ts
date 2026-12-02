function characterReplacement(s: string, k: number): number {
    let freq = new Map<string, number>();
    let left = 0;
    let best = 0;

    for (let right = 0; right < s.length; right++) {
        const char = s[right];
        freq.set(char, (freq.get(char) ?? 0) + 1);

        while (right - left + 1 - Math.max(...freq.values()) > k) {
            const outgoing = s[left];

            freq.set(outgoing, freq.get(outgoing)! - 1)
            left++
        }

        best = Math.max(best, right - left + 1);
    }

    return best
};