
/* this uses Fisher-Yates shuffle. it automatically handles shrinking range.
    On first iteration: i = 25 → j in [0..25]
    Next iteration: i = 24 → j in [0..24]
    etc. */

/* shuffle will almost always result in a different arrangement, since j is random.
   the number of permutations increases with arr.length. it grows factorially.
   Ex: if arr = [1,5,10,50] --> 4! = 24 possible permutations. 
       if arr is 26 values --> 26! =  4.03 × 10²⁶ possible shuffles.
*/
const shuffle = (array) => {
    // avoid mutation
    const arr = [...array];
    for (let i = arr.length - 1; i >= 1; i--) {
        /*	this assigns j to an integer in a range [0,i], where i starts at 26.
            Math.random(): decimal between 0+1 → 0 ≤ r < 1
            r * (i + 1) → 0 ≤ r*(i+1) < i+1
            Math.floor(...) → integer between 0 and i, inclusive */
        let j = Math.floor(Math.random() * (i + 1));
        // swap arr[i] and arr[j] in place - achieves uniformity.
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

export default shuffle;