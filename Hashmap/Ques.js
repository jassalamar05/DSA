// set 
let map=new Map()
// pehela assi map vich hamesha set kruge right
map.set("name","amar")
map.set("age",23)
// ek wari map set ho gya then ohnu get krlo basss that it
console.log(map.get("name"))

// ex 2
let port=[1,2,3,4,5,2,2,2,2]
let hashmap=new Map()

for(let num of port){
    // kya map ch peheli war aya hai :
    if(hashmap.has(num)){
        // set krdo
        hashmap.set(num,hashmap.get(num) +1)
    }else{
        hashmap.set(num,1)
    }
    console.log(hashmap)
}


// dup chekc kro ede ch 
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