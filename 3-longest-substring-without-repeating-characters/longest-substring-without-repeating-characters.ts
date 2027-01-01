function lengthOfLongestSubstring(s: string): number {
    if(s.length<=1) return s.length
let maxLen=1;
    // let currStr=s[0]
    let j=0;
    let newSet= new Set()
for(let i=0;i<s.length;i++){
    // let currStr=s.slice(j,i)

    // console.log("current elemet",s[i])
    //     console.log("currStr length",currStr.length)

    while(newSet.has(s[i])){
        newSet.delete(s[j])
        j++;
   }
newSet.add(s[i])
// console.log("set size", newSet.size)
maxLen=Math.max(maxLen,newSet.size)
    //    console.log("max of the string", maxLen)

}
return maxLen
};