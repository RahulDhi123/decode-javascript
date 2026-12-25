/* 

FUNCTION DEFINATION

      function function_Name(parameters){
          do some Work
          return
       }

 */















/*

ARROW FUNCTIONS
 COMPACT WAY OF WRITING FUNCTION
              const function_Name=(parameters)=>{
                     do some work
              }

 example
 const sum=(a,b)=>{
     return a+b;
 }

 */














 /*
 
 QUES: CREATE A FUNCTION USING FUNCTION KEYWORD THAT TAKES A STRING AND RETURN NUMBER OF VOWELS IN 
       STRING
       
        function vowels_count(s){
           let count=0;
           for(let val of s.toLowerCase()){
               if(val=='a' || val=='e' || val=='i' || val=='o' || val=='u'){
                   count++;
                }
           }
           return count;    
       }
           console.log(vowels_count("rahul"));




QUES: DO THE SAME THING USING ARROW FUNCTION

      const vowel_Count=(s)=>{
        int count=0;
        for(let val of s.toLowerCase()){
          if(val=='a' || val=='e' || val=='i' || val=='o' || val=='u'){
            count++;
            }
        }
        return count;
       }
        
      console.log(vowel_Count("RAHUL"));
       
 */



      












/* 

FOR EACH LOOP IN ARRAY

arr.forEach(callback function)

CALLBACK FUNCTION: A FUNCTION WHICH IS PASSED AS AN ARGUEMENT TO ANOTHER FUNCTION
                   HERE,CALLBACK FUNCTION IS THE FUNCTION TO EXECUTE FOR EACH ELEMENT OF AN ARRAY

arr.forEach(

    (val)=>{
    console.log(val)
    }

    )

QUES: FOR A GIVEN ARRAY OF NUMBERS, PRINT THE SQUARE OF EACH VALUE USING FOR EACH LOOP
     
     let arr=[1,2,3,4,5,6,7,8];
     arr.forEach(
     
        (val)=>{
            console.log(val)
        }
        
        )


*/



 











/*
 SOME MORE ARRAY METHODS

 MAP: CREATES A NEW ARRAY WITH RESULT OF SOME OPERATIONS.THE VALUE ITS CALLBACK RETURN IS USED TO FORM A NEW ARRAY

 EXAMPLE:
     
 let arr=[1,2,3,4,5,6,7,8,9,10];
 let newArr=arr.map((val)=>{
    return val*2
    })

console.log("old array:")
for(let val of arr){
console.log(val);
}

console.log("new array:")
for(let val of newArr){
console.log(val);
}



FILTER: CREATES A NEW ARRAY OF ELEMENTS THAT GIVE A TRUE FOR A CONDITION/FILTER.

EXAMPLE:

let arr=[1,2,3,4,5,6,7,8,9,10];
let newArr=arr.filter((val)=>{
    return val%2==0
    })

console.log("old array:")
for(let val of arr){
console.log(val);
}

console.log("new array:")
for(let val of newArr){
console.log(val);
}

*/











