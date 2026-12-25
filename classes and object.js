/*

PROTOTYPE IN JAVASCRIPT
a javascript object is an entity having state and behaviour(properties and methods)
js objects have special property called prototype








IN JAVASCRIPT PROTOTYPE IS AN OBJECT FROM WHICH OTHER OBJECT CAN INHERIT PROPERTIES AND METHODS










EXAMPLE:
let student = {
    study: function() {
        console.log("Studying");
    }
};

let student1 = {
    name: "Rahul"
};

let student2 = {
    name: "Aman"
};

student1.__proto__ = student;
student2.__proto__ = student;

student1.study();
student2.study();












CLASSES
CLASS IS A PROGRAM CODE TEMPELATE FOR CREATING OBJECTS

class Car{

  setBrand(brand){
    this.brandName=brand;
  }
  start(){
    console.log("start")
  }


  stop(){
    console.log("stop")
  }
}

let fortuner= new Car()                             // creating object
fortuner.setBrand("fortuner");














CONSTRUCTOR IN CLASSES
it is automatically invoked by new
it is used to initialize object

class Car{

  constructor(brand,mileage){
        console.log("creating object")
        this.brand=brand
        this.mileage=mileage
  }

  start(){
    console.log("start")
  }

  stop(){
    console.log("stop")
  }
}


let fortuner= new Car("fortuner",10)
let lexus=new Car("lexus",13)















INHERITANCE IN JS:
INHERITANCE IS PASSING DOWN METHODS FROM PARENT CLASS TO CHILD CLASS
IF CHILD AND PARENTS HAVE SAME METHODS THEN CHILD METHODS WILL BE USED


class Parent{
  hello(){
    console.log("hello")
  }
}

class Child extends Parent{
  hi(){
    console.log("hi")
  }

  hello(){
    console.log("helloooo")
  }
}

let c1=new Child();



















class person{

  constructor(proffesion){
    this.proffesion=proffesion
  }

  eat(){
    console.log("eat")
  }

  sleep(){
    console.log("sleep")
  }
}


class Engineer extends person{
  work(){
    console.log("write code and solve problems")
  }
}

class Doctor extends person{
  work(){
    console.log("treat patients")
  }
}

class Lawyer extends person{
  work(){
    console.log("solve cases")
  }
}

let e=new Engineer("Engineer")
let d=new Doctor("Doctor")
let l=new Lawyer("Lawyer")

















SUPER KEYWORD
-> NOW WHEN WE MAKE A DERIVED CLASS FROM A PARENT CLASS VIA CONCEPT OF INHERITANCE SO THE DERIVED CLASS MAY HAVE ITS OWN CONSTRUCTOR
   BUT WHILE MAKING AN OBJECT OF DERIVED CLASS YOU MUST HAVE TO CALL CONSTRUCTOR OF PARENT CLASS FIRST BEFORE RETURNING FROM DERIVED
   CONSTRUCTOR

   SUPER KEYWORD IS USED TO CALL CONSTRUCTOR OF PARENT CLASS TO ACCESS PARENT CLASS'S PROPERTIES AND METHODS




class person{

  constructor(proffesion){
    this.proffesion=proffesion
  }


  eat(){
    console.log("eat")
  }

  sleep(){
    console.log("sleep")
  }
}



class Engineer extends person{

  constructor(){
    super("engineer")
    console.log("created")
    super.eat()
  }
  work(){
    console.log("write code and solve problems")
    super.eat()
  }
}


class Doctor extends person{
  work(){
    console.log("treat patients")
  }
}


class Lawyer extends person{
  work(){
    console.log("solve cases")
  }
}

let e=new Engineer("Engineer")
let d=new Doctor("Doctor")
let l=new Lawyer("Lawyer")

e.eat()










QUES:YOU ARE CRAETING A WEBSITE FOR YOUR COLLEGE. CRAETE A CLASS USER WITH TWO PORPERTIES, NAME AND EMAIL, IT ALSO HAS A METHOD CALLED 
     VIEWDATA() THAT ALLOW USER TO SEE WEBSITE DATA.

QUES: CRAETE A NEW CALSS CALLED ADMIN WHICH INHERITS FROM USER. ADD A NEW METHOD CALLED EDIT DATA TO ADMIN THAT ALLOW IT TO EDIT WEBSITE DATA


   
let DATA="secret info"

class User{
  constructor(name,email){
    this.name=name;
    this.email=email;
  }

  viewData(){
  console.log(DATA);
  }
}


let student1=new User("rohit","456@gmail.com");
let student2=new User("rahul","123@gmail.com");



class Admin extends User{

  constructor(name,email){
    super(name,email);
    
  }
  editData(){
   DATA="some new info";
  }
}.  





 */