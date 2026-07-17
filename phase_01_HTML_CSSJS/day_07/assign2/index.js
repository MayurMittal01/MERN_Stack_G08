//Array Methods in JS

// for(let i=0; i<arr.length; i++){
//     console.log(arr[i])
// }

//It will reduce line of codes
//easy to read
//Mostly used in react

//forEach
// arr.forEach((el, index)=>{
//     console.log(el, index)
// })

let arr = [2,4,5,6,7,8]
// map, filter, reduce
// Higher Order Functions
// A function which takes another function as an argument

// callBack function --> it is passed to another function

//map --> It will return array

let sq=arr.map((el)=>el**2)
console.log(sq)

let products=[
    {"name":"Iphone-14","price":70000,"qty":4},
    {"name":"S24-ULTRA","price":120000,"qty":2},
    {"name":"Motorola","price":20000,"qty":3},
]

