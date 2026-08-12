// Functions


//Default Function
// function fun_name(){
//     console.log("Hello I Am default Function");
// }
// fun_name()


//Parameterized funcion

// function para_fun(a,b){
//     console.log(a+b);

// }

// para_fun(11,11)


//ananomus function

// function(p,q){
//     console.log(p-q);

// }

// (11,12)


//IIF (Imediate Invoke Function)

// (
//     function(p,q){
//         console.log(p-q);
//     }

//     (22,11)
// )


//arrow function ()=>

// let div=((m,n)=>{
//     console.log(m/n);
// })
//  div(122,11)


 //nested function


//     Nested Function Using Return keyword
 //  function grandparent(){
    
    //  console.log("Hello i am Grandparent");
 
    //  function parent(){
    //         console.log("Hello I am Parent");
    
    
    //         function child(){
    //                 console.log("Hello Iam Child");
    //             }
    //             return child
        
    //         }
    //         return parent
    //      }
        
    //      grandparent()()()



    
//     Nested Function without Using Return keyword

function grandparent(){     

console.log("Hello i am Grandparent");
 
     function parent(){
            console.log("Hello I am Parent");
    
    
            function child(){
                    console.log("Hello Iam Child");
                }
             child()
        
            }
         parent()
         }
        
         grandparent()


         

