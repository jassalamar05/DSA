// set 
let map=new Map()
map.set("name","Amar")
map.set("age",23)

// get values 
console.log(map.get("name"))
console.log(map.get("city"))

// has -> check karta hai key hai ya nai
console.log(map.has("name"))

let pot=[1,2,3,4,5]
let hashmap=new Map()
for(let num of [1,2,3,2,1]){
    // kya mao ch pehea hai ve
    if(hashmap.has(num)){
        // then ohnu set krdo 
        hashmap.set(num,hashmap.get(num)+1)
    }else{
        // ke pehelo warihaoi then jsut say like it is one
        hashmap.set(num,1)
    }
}
console.log(hashmap)