function twoSum(nums: number[], target: number): number[] {
    let testMap=new Map<number,number>();
    for(let i=0;i<nums.length;i++){
        let needed=target-nums[i]
        if(testMap.has(needed)){
            // let value=testMap.get(input[i])
            let result=[i,testMap.get(needed)].sort()
            return result
        }
        else{
            testMap.set(nums[i],i)  
        }
    }
    // [...testMap.entries().filter(([key,value]=>))
};