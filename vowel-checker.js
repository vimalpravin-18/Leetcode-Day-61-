/**
 * @param {string[]} wordlist
 * @param {string[]} queries
 * @return {string[]}
 */
var spellchecker = function(wordlist, queries) {
    const vowels = new Set(['a', 'e', 'i', 'o', 'u']);
    
    const devowel = (word) => {
        return word.toLowerCase().replace(/[aeiou]/g, '*');
    };

    // Preprocessing
    const wordset = new Set(wordlist);
    const caseMap = new Map();
    const vowelMap = new Map();

    for (let word of wordlist) {
        let lower = word.toLowerCase();
        if (!caseMap.has(lower)) caseMap.set(lower, word);
        
        let vword = devowel(word);
        if (!vowelMap.has(vword)) vowelMap.set(vword, word);
    }

    // Processing queries
    const result = [];
    for (let query of queries) {
        if (wordset.has(query)) {
            result.push(query);
        } else if (caseMap.has(query.toLowerCase())) {
            result.push(caseMap.get(query.toLowerCase()));
        } else if (vowelMap.has(devowel(query))) {
            result.push(vowelMap.get(devowel(query)));
        } else {
            result.push("");
        }
    }

    return result;
};
