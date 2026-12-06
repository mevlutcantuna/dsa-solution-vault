function groupAnagrams(strs: string[]): string[][] {
    let result: Record<string, string[]> = {}

    for (const str of strs) {
        if(result[sortByCharFreq(str)]) {
            result[sortByCharFreq(str)].push(str)
        }else {
            result[sortByCharFreq(str)] = [str]
        }
    }

    return Object.values(result)
};

function sortByCharFreq(s: string): string {
    const arr = new Array(26).fill(0);
    const charAt = (char: string): number => char.charCodeAt(0) - 97;
    let result: string = "";

    for (const char of s) {
        arr[charAt(char)] = (arr[charAt(char)] ?? 0) + 1
    }

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] !== 0) {
            result += String.fromCharCode(i + 97).repeat(arr[i])
        }
    }

    return result
}

function isAnagram(s: string, t: string): boolean {
    if (s.length !== t.length) return false

    let freqS = {};
    let freqT = {};

    for (let i = 0; i < s.length; i++) {
        freqS[s[i]] = (freqS[s[i]] ?? 0) + 1;
        freqT[t[i]] = (freqT[t[i]] ?? 0) + 1;
    }

    for (const char in freqS) {
        if (freqS[char] !== freqT[char]) return false
    }

    return true
}