function isPalindrome(x: number): boolean {
 let stringArray=x.toString().split("")
let reversed=""
let reversedArray=[]
 console.log("array",stringArray)
for (let i=stringArray.length-1;i>=0;i--){
reversedArray.push(stringArray[i])
}
reversed=reversedArray.join("")
console.log("reversed",reversed)
if(x.toString()==reversed){
  console.log("this is palindrome")
  return true
}
else{
   console.log("this is not a palindrome")
   return false
}
};