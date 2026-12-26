function getData(dataId){
    return new Promise((resolve,reject)=>{
     
      setTimeout(()=>{
        console.log(dataId)
        resolve("success")
      },3000)
    })
}

console.log("getting data 1.........")
getData("data 1").then(()=>{
  console.log("getting data 2..........")
  getData("data 2").then(()=>{
    console.log("getting data 3.........")
    getData("data 3").then((res)=>{
      console.log(res)
    })
  })
})