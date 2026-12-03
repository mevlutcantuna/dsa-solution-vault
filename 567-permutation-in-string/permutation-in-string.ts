function checkInclusion(s1: string, s2: string): boolean {
    if (s1.length > s2.length) return false;

    const freqS1: Record<string, number> = {};
    const freqS2: Record<string, number> = {};

    for (let i = 0; i < s1.length; i++) {
        const charS1 = s1[i];
        const charS2 = s2[i];

        freqS1[charS1] = (freqS1[charS1] ?? 0) + 1;
        freqS2[charS2] = (freqS2[charS2] ?? 0) + 1;
    }

    for(let i = 0; i <= s2.length - s1.length; i++){
        let matches = true

        for(const char in freqS1){
            if(freqS1[char] !== freqS2[char]){
                matches = false
                break;
            }
        }

        if(matches) return true
        if(i === s2.length - s1.length) break

        freqS2[s2[i]]--
        freqS2[s2[i+s1.length]] = (freqS2[s2[i+s1.length]] ?? 0) + 1;
    }

    return false
};