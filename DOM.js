/* 

WINDOW OBJECT: THE WINDOW OBJECT REPRESENT THE OPEN WINDOW IN BROWSER. IT IS BROWSER'S OBJECT NOT JAVASCRIPT'S AND IS AUTOMATICALLY
               CREATED BY BROWSER

               IT IS A GLOBAL OBJECT WITH LOT OF PROPERTIES AND METHODS









WHAT IS DOM?

WHEN A WEB PAGE IS LOADED ,THE BROWSER CREATES A DOCUMENT OBJECT MODEL(DOM OF A PAGE)



                                                        WINDOW
                                                           |
                                                        DOCUMENT
                                                           |
                                                          HTML
                                                           |
                                                           |
                                                  ---------------------    
                                                  |                   | 
                                                HEAD                 BODY
                                                  |                   |
                         --------------------------------           -----------------------------
                         |.       |.        |.         |.            |                         |
                         META.    META.     TITLE.    LINK.         DIV.                      SCRIPT
                                                                     |
                                                                     ---------------------------
                                                                     |.        |.        |.    |
                                                                     IMG.      P.        H1    DIV






                                                                     



DOM MANIPULATION

-> SELECTING WITH ID
document.getElementById("myId")

-> SELECTING WITH CLASS
document.getElementByClass("myClass")

-> SELECTING USING TAG
document.getelementByTagName("tag")

-> QUERY SELECTOR
document.querySelector("#myId, .myClass, tag")
// return first element

document.querySelectorAll("#myId, .myClass, tag")
// return a node list







PROPERTIES

let para=document.querySelector("#para1")
console.log(para.tagName());               // return tag for element nodes
console.log(para.innerText());             // return the text content of element and all its children
console.log(para.innerHTML());             // return the plain text or HTML contents in teh element
console.log(para.textContent());           // return textual content even for hidden elements



QUES: CREATE A H2 HEADING ELEMENT WITH TEXT-"HELLO JAVASCRIPT". APPEND "FROM HTML,CSS" TO THIS TEXT USING JS.
QUES: CRAETE 3 DIVS WITH COMMON CLASS NAME-"BOX". ACCESS THEM AND ADD SOME UNIQUE TEXT TO EACH OF THEM.








// ATTRIBUTES

. getAttribute(attr).          // to get attribute value
. setAttribute(attr,val).      // to set attribute value






// STYLE

  node.style="value"

  EXAMPLE

  let val=document.querySelector("div");
  val.style.backgroundColor="red";
  val.style.fontSize="10px";









  // INSERT ELEMENT

let el=document.createElement("div").   //use to create new element

  . node.append(el)       // add at end of the node(inside)
  . node.prepend(el).     // add at start of the node(inside)
  . node.before(el).      // add before the node (outside)
  . node.after(el).       // add after the node(outside)







  // DELETE ELEMENT

  . node.remove().       // remove the node













  QUES: CREATE A NEW BUTTON ELEMENT. GIVE IT A TEXT "CLICK-ME", BACKGROUND COLOR OF RED AND TEXT COLOR OF WHITE
        INSERT THE BUTTON AS THE FIRST ELEMENT INSIDE BODY TAG


  QUES: CREATE A <P> TAG IN HTML, GIVE IT CLASS AND SOME STYLING.
        NOW CREATE A NEW CLASS IN CSS AND TRY TO APPEND THIS CLASS TO THE <P> ELEMENT
        DID YOU NOTICE HOW YOU OVERWRITE THE CLASS NAME WHEN YOU ADD A NEW CLASS
        SOLVE THIS PROBLEM USING CLASSLIST

        SO IN THE ABOVE 2ND QUES IT IS NOT POSSIBLE TO APPEND ANOTHER CLASS USING SET ATTRIBUTE BECAUSE IT OVERWRITES PREVIOUS CLASS
        SO WE USE CLASSLIST INSTEAD OF SET ATTRIBUTE

        let para=document.querySelector("p")
        p.classList.add("className")
        p.classList.remove("className")
        console.log(p.classList). // print list of all the classes of the element

*/