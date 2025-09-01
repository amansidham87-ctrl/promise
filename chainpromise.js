
//chaining promise



let prom1= new Promise((resolve,reject)=>{
    resolve("succesfull");
})

.then (error=>{
    console.log(error)
    return "completed"
})
.then(error=>{
    console.log(error)})