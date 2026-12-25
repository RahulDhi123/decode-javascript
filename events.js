/*

EVENTS IN JS 





EVENTS: THE CHANGE IN THE STATE OF THE OBJECT IS KNOWN AS EVENT

. MOUSE EVENTS.              (CLICK,DOUBLE CLICK)
. KEYBOARD EVENTS            (KEYPRESS,KEYUP,KEYDOWN)
. FORM EVENTS                (SUBMIT etc)










EVENT OBJECT: IT IS A SPECIAL OBJECT THAT HAS DETAIL ABOUT THE EVENT
              ALL EVENT HANDLERS HAVE ACCESS TO THE EVENT OBJECT'S PROPERTIES AND METHODS


              node.event=(e)=>{
                // handle here
                }

                e.target,e.type,e.clientX,e.clientY











 EVENT LISTENERS




 node.addEventListeners(event,callback)

 EXAMPLE:
 
 let btn1=document.querySelector("button")

 btn1.addEventListeners("click",()=>{console.log("button 1 was clicked handler 1")})


 btn1.addEventListeners("click",()=>{console.log("button 1 was clicked handler 2")})


 btn1.addEventListeners("click",()=>{console.log("button 1 was clicked handler 3")})

 // FOR THE SAME NODE AND SAME EVENT WE CAN ADD MULTIPLE EVENT LISTENERS







 node.removeEventListeners(event,callback)
 NOTE: HERE THE CALLBACK REFERENCE SHOULD BE SAME TO REMOVE

 EXAMPLE: IN THE ABOVE ADD EVENT LISTENERS I HAVE TO REMOVE HANDLER 2 EVENT LISTENER SO FOLLOWING ARE 2 WAYS 1 IS CORRECT AND OTHER IS WRONG

 btn1.removeEventListeners("click",()=>{console.log("button 1 was clicked handler 2")}) // method 1












// METHOD-2 THE RIGHT ONE

 let btn1=document.querySelector("button")

 btn1.addEventListeners("click",()=>{console.log("button 1 was clicked handler 1")})

const handler2=()=>{
    console.log("button 1 was clicked handler 2")
    }
 btn1.addEventListeners("click",handler2)


 btn1.addEventListeners("click",()=>{console.log("button 1 was clicked handler 3")})

 btn1.removeEventListener("click",handler2)










 QUES: CREATE A TOGGLE BUTTON THAT CHANGES THE SCREEN TO DARK MODE WHEN CLICKED AND LIGHT MODE WHEN CLICKED AGAIN

HTML CODE

 <!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
    <link rel="stylesheet" href="/style.css">
</head>
<body>

      <button><i>Change Mode</i></button>
    <script src="/script.js"></script>
</body>

</html>
















CSS CODE 

button{
    background-color: rgb(95, 92, 92);
    border-radius: 13px;
    border: solid black 3px;
    padding: 10px;
}


.light{
    background-color: white;
    
   
}

body{
    transition: 0.9s ease;
}


.dark{
    background-color: black;

}


.lightBtn{
     background-color: rgb(95, 92, 92);
    border-radius: 13px;
    border: solid black 3px;
    padding: 10px;
}


.darkBtn{
     background-color: rgb(95, 92, 92);
    border-radius: 13px;
    border: solid white 3px;
    padding: 10px;
}


button:active{
    opacity: 0.5;
}














JS CODE

let body=document.querySelector("body")
let btn=document.querySelector("button")



btn.addEventListener("click",()=>{
  let clas=body.getAttribute("class")
  if(clas=="light"){
    body.setAttribute("class","dark")
    btn.setAttribute("class","darkBtn")
   
  }
  else{
    body.setAttribute("class","light")
    btn.setAttribute("class","lightBtn")
   

  }

})


*/