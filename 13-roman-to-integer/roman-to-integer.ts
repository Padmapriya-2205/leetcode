function romanToInt(s: string): number {
        const strArray=s.split("")
    console.log("splitted",strArray)
    const romanMap=new Map<string,number>([
  ["I", 1],
  ["V", 5],
  ["X", 10],
  ["L", 50],
  ["C", 100],
  ["D", 500],
  ["M", 1000],
])
let numberValue=0
//     for(let i=0;i<strArray.length;i++){
//       let current=romanMap.get(strArray[i])??0;
//       let next=romanMap.get(strArray[i+1])??0
//   if (current >= next) {
//     numberValue += current;
//   } else {
//     numberValue-=current
//   }
// }

let i=0
while( i < strArray.length){
      let current=romanMap.get(strArray[i])??0;
      let next=romanMap.get(strArray[i+1])??0
      if (current >= next) {
    numberValue=numberValue+current
  i++
  } else {
        numberValue=numberValue+(next-current)
        i=i+2
  }
}
return numberValue
};