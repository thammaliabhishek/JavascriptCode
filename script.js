// -------------------------------------JAVASCRIPT--------------------------------












// ------------------DAY -2----------------------

// --->Concat

// let str1 = "Abhishek"
// let str2 = " Thammali"
// let str3 = " Web Dev"

// let out = str1.concat(str2,str3)
// console.log(out);




// --->ToUppeCase

// console.log(str1.toUpperCase());

// console.log(str1.toLowerCase());


// ---Trim

// let val = "       Abhishek                   "
// console.log(val);
// console.log(val.length);

// let out = val.trim()
// console.log(out);
// console.log(out.length);
 



// ---->Math

// console.log(Math.PI);
// console.log(Math.sqrt(25));
// console.log(Math.round(23.99883));
// console.log(Math.floor(23.99883));
// console.log(Math.ceil(23.99883));
// console.log(Math.min(1,23,3));
// console.log(Math.max(23,66,4443,22222));
// console.log(Math.pow(2,2));



// ---Random Number

// Math.random() //[ 0,1]

// let randoNumber = Math.random() * 10 //[0,10]

// let randoNumber = Math.random() * 3 + 7 //[7,9]

// console.log(Math.floor(randoNumber));


// console.log();


// ----------OTP--------

// let otp = Math.random() * 900000 + 100000

// console.log(Math.floor(otp));


// -------->CONDITIONS


// let age =  10

// if(age < 18){
//     console.log("No Entry");
// }else if(age >= 18 && age <= 25){
//     console.log("You can Enter but no Drink");
// }else if(age >=  25){
//     console.log("you can Enjoy the drink");
// }




// --------------------DAY-3-----------------

// ---Conditions(if-else)


// let age = prompt("what is your age?")

// if(age < 18){
//     console.log("you are not eligible");
// }else{
//     console.log("can vote");
// }




// -----[&&   ,  || ,  !]

// let bool = !true
// console.log(bool);




// ---[  && operator ]


// let attendance = 35
// let marks = 45

// if(attendance >=  56  || marks >= 35){
//     console.log(" for OR pass");
// }else{
//     console.log("fail");
// }

// if(attendance >=  56  && marks >= 35){
//     console.log("pass");
// }else{
//     console.log(" for AND fail");
// }




// ------------LOOPS-----------


// for(let i=1;i<=10;i++){
//     console.log(i);
// }

// let i=1

// while(i <= 10){
//     console.log(i);
//     i++
// }


// do{
//     console.log(i);
//     i++
// }while(i <=10)




// -----------------Arrays-----------


// let arr = [1,2,3,4,5]//homogenous
// let disArr = ["Abhi",true,12]//hetrogenous
// console.log(arr);
// console.log(disArr);

// // --->Index

// console.log(arr[0]);
// console.log(disArr[0]);
// console.log(arr[3]);
// console.log(disArr[2]);


// let arr=[1,2,3,[33,44,[333,555,777],55],"Abhishek",]

// // console.log(arr[3][2][1]);

// console.log(arr[3][3]);



// ---------------OBJECTS-----------


// let obj={
//     name:"Abhi",
//     age:27,
//     vill:"Ravirala",
//     dob:1998
// }

// // -->bts all key are stored as String

// console.log(obj["name"]);
// console.log(obj["age"]);


// // ---> dot notation
// console.log(obj);
// console.log(obj.name);



// ----For-in            For-of------------------


// ---> for-in (objects)

// let obj={
//     firstName:'Abhishek',
//     lastName:'Thammali',
//     age:27,
//     isLogged:true
// }

// for(let i in obj){
//     // console.log(obj.item);❌
//     // console.log(obj['i']);❌
//     console.log(obj[i]);
// }




// // --->For-of

// let arr=[1,2,3,4,"Abhi"]

// for(let i of arr){
//     console.log(i);
// }




// ----------UNDEFINED AND NULL-----------

 




// ----------------PHASE - 2----------------------


// [ LET   VAR    CONST ]


// let a = 10
// let a = 20 //error
// console.log(a);

// let a = 10
// a = 120
// // console.log(a);✅



// var a = 10
// var a = 20//no error
// console.log(a);


// var a = 10
// a =200//no error
// console.log(a);



// const a = 10
// const a = 20//error
// console.log(a);


// const a = 10
// a = 20//error
// console.log(a);























// ------------------PHASE-2---------------------------


// -------->eXECUTION CONTEXT


// var a = 10

// console.log(a);//10

// function bro(){
//     console.log("hello bro");
// }
// bro()//hello bro


// console.log(a);//undefined
// var a = 20

// console.log(a);//20
// bro()//hello bro
// function bro(){
//     console.log("helllo bro");
// }












// ----Hoisting----------------


// [VAR,   LET,    CONST]


//VAR--->
// -->no error
// var a = 10;
// console.log(a);
// var a = 20
// console.log(a);


// -->No error
// var a = 10;
// console.log(a);
//  a = 20
// console.log(a);



// --LET
//-->Error
// let a = 10;
// console.log(a);
// let a = 20
// console.log(a);

// -->No Error
// let a = 10;
// console.log(a);
//  a = 20
// console.log(a);




//-->CONST

// -->error
// const a = 10;
// console.log(a);
// const a = 20
// console.log(a);


// const a = 10;
// console.log(a);//10
//  a = 20
// console.log(a);//error










// --------------------FUNCTIONS------------------

// function sum(){
//     let a = 10
//     let b = 20
//     let c = a + b
//     return c//stored the value will be shown when we call the function 
// }

// let returnVal = sum()
// console.log(returnVal);



// function sum(a,b){
//     let c = a + b
// }

// let returnVal = sum(10,20)
// console.log(returnVal);//undefined



// function sum(a,b){
//     let c = a + b
//     return c
// }

// let returnVal = sum(10,20)
// console.log(returnVal);//30




// function sum(a,b = 40){
//     let c = a + b
//     return c
// }

// let returnVal = sum(10,20)
// console.log(returnVal);//30




// /---------------------------------------------------------------

// ---Dead Temporal ZOne

// console.log(x);//undefined
// console.log(y);//error
// console.log(z);

// var x = 10
// let y = 20
// const z = 30











// --------------Scopes-------------


// var a =10 //global
// let b = 20 // script
// const c = 30 // script


// if(true){
//     var d = 100 //global
//     let e = 200 // block
//     const f = 300 // block
// }

// function sam(){
//     var g = 1000//functional
//     let h = 2000 // block
//     const i = 3000 //block
// }

// sam()





// --------------DAY 6--------------------------


// ----->Lexical Scope------------


// var a = 10;

// function vohra(){
//     let c = 40;
//     let d = 30;
//     function sam(){
//         console.log(c);
//     }
//     sam();
//     console.log(c);
// }
// vohra()

// console.log(a);

// --------------------------------------------


// var a = 10;
// let b = 20;
// const c = 30;

// console.log(a); // 10 
// console.log(b); // 20
// console.log(c); // 30

// --------------------------------------------

// hoisting happening? ✅

// console.log(a); // undefined
// console.log(b); // tdz
// console.log(c); // tdz

// var a = 10;
// let b = 20;
// const c = 30;

// // --------------------------------------------

// var a = 10;
// let b = 20;
// const c = 30;

// if(true){
//     var d = 100; //global
//     let e = 200; //block
//     const f = 300; //block
// }

// console.log(d); // 100
// console.log(e); // err
// console.log(f); // 

// // --------------------------------------------

// var a = 10; //global
// let b = 20; //script
// const c = 30; //script

// if(true){
//     var a = 100; //global ✅
//     let b = 200;  // block ❌
//     const c = 300; // block ❌
// }

// console.log(a); // 100
// console.log(b); // 20
// console.log(c); // 30


// --------------------------------------------


// var a = 10; // global
// let b = 20; // script

// function sam(){
//     console.log(a);
//     var a = 200; // functional -> 200
//     let b = 500; // block -> 500
//     console.log(b);
// }

// console.log(a);
// sam()
// console.log(a);


// --------------------------------------------


// var a = 10; // global  200
// let b = 20; // script  20

// if(true){
//     console.log(a);
//     var a = 200; // global
//     let b = 500; // block  500
//     console.log(b);
// }

// console.log(a); // 
// console.log(b); // 

// 10
// 500
// 200
// 20

// --------------------------------------------


// abc()
// var abc = 10;
// function abc(){
//     console.log("hi guyz");
// }
// abc()












//-----------------Closures---------------------


// function counter(){
//     let count = 3
//     function increment(){
//         return count++
//     }
//     return increment()
// }

// console.log(counter());















// ----------------Array Methods------------------



// 1-->forEach()

// let arr = [1,2,3,4,5]

// let returnVal = arr.forEach(function(item,index){
//     console.log(item + index);
//     return "sam"//makes no sense
// })

// console.log(returnVal);//undefined



// let arr = [1,2,3,4,5]

// arr.forEach( function(item,index){
//     console.log(item * 2);
// })



// -->Map()

// let arr = [1,2,3,4,5]

// let newArray = arr.map( function(item,index){
//     return item * item
// })

// console.log(arr);//length = 5
// console.log(newArray);//length = 5




// 3.fliter()

// let arr = [2,4,6,9,10]

// let newArray = arr.filter( function(item,index){
//     if(item%2 !==0){
//         return true
//     }
// })

// console.log(arr);
// console.log(newArray);



// let arr = [2,3,4,6,7]

// let newArray = arr.map( function(item,index){
//     return item * 2
// }).filter(function(item,index){
//     if(item >= 10){
//         return item
//     }
// })

// console.log(arr);
// console.log(newArray);


// let arr = [10,20,65,30,40]

// function nav(arr){
//     let newArray = arr.filter(function(item,index){
//         if(item%2 === 0){
//             return true
//         }
//     })
//     return newArray
// }

// console.log(nav(arr));




// -->Some

// let arr = [10,20,30,40,55,60]

// let returnVal = arr.some(function(item,index){
//     if(item%11 === 0){
//         return true
//     }
// })

// console.log(returnVal);


// -->Every()

// let arr = [10,20,30,40,55,60]

// let returnVal = arr.every(function(item,index){
//     if(item%11 === 0){
//         return true
//     }
// })

// console.log(returnVal);




// -->reduce()


// let arr = [1,2,3,4,5,6]

// let returnVal = arr.reduce(function(acc,curr){
//     return acc = acc + curr
// },0)

// console.log(returnVal);














// -----------------Constructor-------------------




// function sam(){

// }
// console.log(sam());//undefined


// function abhi(){

// }

// console.log(new abhi());//empty object




// function Sam(brandName,colorName,num,bool){
// //      this.brand = "Nike"
// //      this.color = "Red"
// //      this.size = 8
// //      this.warrenty = false
//      this.brand = brandName
//      this.color = colorName
//      this.size = num
//      this.warrenty = bool
// }
// }

// console.log(new Sam());

// let p1 = new Sam("Nike","black",7,true)
// console.log(p1);

// let p2 = new Sam("puma","green",9,false)
// console.log(p2);





// -------------Constructor----------------

// function Abhi(firstName,bool,subject){
//      this.name = firstName
//      this.hasVoted = bool
//      this.mentor = subject
//      this.greet = function(){
//      console.log("hello");
// }
// }


// --->to Store the the function in protoType

// Abhi.prototype.greet = function(){
//      console.log("hello");
// }


// let p1 = new Abhi("Abhishek",true,"fullStack")
// console.log(p1);
// p1.greet()





// ------------Classes-------------------


// class Abhi{
//      constructor(firstName,bool,subject){
//      this.name = firstName
//      this.hasVoted = bool
//      this.mentor = subject
//      }
//      greet(){
//           console.log("hello");

//      }
// }

// class Iphone extends Abhi{
//      constructor(name,hasVoted,mentor,price){
//           super(name,hasVoted,mentor)
//           this.price = price
//      }
//      greet(){
//           console.log("welocme to Iphone");
//      }
//      bye(){
//           console.log("bye bye");
//      }

// }


// let p1 = new Abhi("Abhishek",true,"fullStack")
// console.log(p1);
// p1.greet()
// // p1.bye()//error

// let p2 = new Iphone("Sai",false,"Vfx",100000)
// console.log(p2);
// p2.greet()
// p2.bye()





// ---------------ProtoType------------------


// let obj={
//      a:"Abhi",
//      fn:function(){
//           console.log("hello");
//      }
// }


// console.log(obj.a);//abhi
// obj.fn()//hello
// console.log(obj.s);//undefined

// // obj.sam()//error function not defined

// obj.toString()//
// console.log(obj.toString());//object object 

// console.log(obj);





// --------------------THIS keyword------------------



// --->function Calling

// function sam(){
//     console.log(this);//window
// }

// sam()


// -->Method Calling

// let obj ={
//     a:10,
//     b:20,
//     fn:function(){
//         console.log(this);//obj
//     }
// }

// obj.fn()



// -->Practice


// let obj={
//     a:"i am Abhi",
//     fun:function(){
//         console.log(this,"1");//obj
//         function bhai(){
//             console.log(this,"2");//window
//         }
//         bhai()
//     }
// }

// obj.fun()


// let ans = obj.fun
// ans()//both are windows for this calling




// --->Constructor Calling

// function Sam(user){
//     // this.naam=user
//     console.log(this);
// }


// let p1 = new Sam("Abhishek")
// let p2 = new Sam("Sai")
// console.log(p1);
// console.log(p2);




// ---->Arrow Function


// let square = (n)=>{
//     return n*n
// }

// console.log(square(7));





// let square = (n)=> n*n


// console.log(square(7));



// let square = n=> n*n


// console.log(square(7));




// let obj={
//     a:10,
//     fn:()=>{
//         console.log(this,"1");//window (depends on parent this)
//         function bhai(){
//             console.log(this,"2");//window
//         }
//         bhai()
//     }
// }

// obj.fn()







// let obj={
//     a:10,
//     fn:function (){
//         console.log(this,"1");//obj
//          let sam = ()=>{
//             console.log(this,"2");//obj
//         }
//         sam()
//     }
// }

// obj.fn()





// let obj={
//     a:10,
//     fn:()=>{
//         console.log(this,"1");//window
//          let sam = ()=>{
//             console.log(this,"2");//window
//         }
//         sam()
//     }
// }

// // obj.fn()

// let ans = obj.fn;
// ans()








// ---------Indirect Calling(call,apply,bind)


// let obj={
//     a:10,
//     fn:function(x,y,z){
//         console.log(this.a,x,y,z);
//     }
// }

// let obj2={
//     a:20
// }


// // -->Both are executing the fn with changing this keyword

// // obj.fn()
// obj.fn.call(obj2,10,20,30)//call=>change the reference of this keyword,call accepts comma separates

// obj.fn.apply(obj2,[100,200,300])//apply=>change the reference of this keyword,apply accepts arguments in array


// // Creates a copy of that fn (doesnot execute it)

// let copiedFn = obj.fn.bind(obj2,10,20,30)//apply=>change the reference of this keyword,creates the copy fn
// copiedFn()







// --------------PHASE-3----------------------

// -------------Async Programming---------------





// console.log("hello");
// setTimeout(function(){
//     console.log("6 sec");
// },6000)
// setTimeout(function(){
//     console.log("3 sec");
// },3000)
// console.log("bye");


// total time taken is 6 sec because both start at the same time 


// console.log("hello");
// setTimeout(function(){
//     console.log("3 sec-1");
// },3000)
// setTimeout(function(){
//     console.log("3 sec-2");
// },3000)
// console.log("bye");



// console.log("hello");
// setTimeout(function(){
//     console.log("0 sec");
// },0)

// console.log("bye");





// setInterval(function(){
//     console.log("hello");
// },2000)




// let id=setInterval(function(){
//     console.log("hello");
// },2000)


// clearInterval(id)//to stop 




// let id2=setInterval(function(){
//     console.log("hello");
// },2000)




// setInterval(function(){
//     clearInterval(id2)
// },20000)





// ----------------CallBack Hell--------------------------







// -----------------------Promises-------------

// let p1 = new Promise((resolve,reject)=>{
//     let data = "100 rupees"
//     let error = "not given"
//     resolve(data)
//     reject(error)
// })

// p1.then(function(res){
//     console.log(res,"resolved");
// })
// .catch(function(er){
//     console.log(er,"rejected");
// })
// .finally(function(){
//     console.log("i come every time");
// })










// -------------Async-Await

// ----calling api with only fetch()


// function callingApi(){
//     fetch("https://api.tvmaze.com/search/shows?q=girls")
//     .then(function (data){
//         console.log(data,"partial data");
//         return data.json()
//     }).then(function(res){
//         console.log(res);
//     })
//     .catch(function(err){
//         console.log(err);
//     })
// }


// callingApi()




//--------------fetch with async and Await----------------



// async function callingApi(){
//    let data = await fetch("https://api.tvmaze.com/search/shows?q=girls")

//    let resp = await data.json()
//    console.log(resp);
// }


// callingApi()











// -------Axios------------


// axios.get("https://api.tvmaze.com/search/shows?q=girls")
// .then(function(res){
//     console.log(res.data);
// })
// .catch(function(err){
//     console.log(err);
// })




// ----Async and await with axios


async function callingAxios(){
    let res = await axios.get("https://api.tvmaze.com/search/shows?q=girls")
    console.log(res.data);
}


callingAxios()






