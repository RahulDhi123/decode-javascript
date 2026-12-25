function getData(dataId,getNextData){
  setTimeout(()=>{
    console.log(dataId)
    if(getNextData){
     
      getNextData();
    }
  },4000)
 
}



getData("data 1",()=>{
  console.log("getting data 2........")
  getData("data 2",()=>{
    console.log("getting data 3.........")
    getData("data 3",()=>{
      console.log("getting data 4........")
      getData("data 4")
    })
  })
})