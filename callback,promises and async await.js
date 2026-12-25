/* 

CALLBACK HELL:
Callback Hell is a situation in JavaScript where multiple callbacks are nested inside one another, making the code difficult to read, understand, debug, and maintain.

It is also called the Pyramid of Doom because the code keeps moving towards the right.


function getData(dataId,getNextData){
  setTimeout(()=>{
    console.log(dataId)
    if(getNextData){
     
      getNextData();
    }
  },4000)
 
}

// callback hell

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














PROMISES
A Promise is an object in JavaScript that represents the eventual completion or failure of an asynchronous operation.

In simple words:

Imagine you order food online.
- You place an order.
- The restaurant starts preparing it.
- Eventually, your food is delivered OR the order gets cancelled.
You don't get the result immediately. You get a promise that the result will be available later.

That's exactly how Promises work in JavaScript.



*/