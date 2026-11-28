// freq find krni hai hashmap do 

let fd=[1,2,2,3,1,2,4,3]
let hash=new Map()

for(let i=0;i<fd.length;i++){
    hash.set(fd[i],(hash.get(fd[i]) || 0) +1)
}
console.log(hash)

// dup check
function Duplicacy(arr){
    let map=new Map()

    for(let num of arr){
        if(map.has(num)){
            return true
        }
        map.set(num,true)
    }
    

return false
}
console.log(Duplicacy([1,2,3,4]))
console.log(Duplicacy([1,2,2,3]))