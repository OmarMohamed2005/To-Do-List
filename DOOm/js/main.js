// Query selector===> jukar taqdar tadilo (# name id (0) , . name class (1,2), name tage direct(3,4))
//Query selectorAl
//0- var x = document.querySelector("#demo");
//console.log(x);
//1- var x = document.querySelector(".mouse");
//console.log(x);
//2- var x = document.querySelector(".mouse:nth-of-type(3)");
//x.style.color="red";
 //3-var x = document.querySelector("p");
//x.style.color="red";
//4-var x = document.querySelector("p:nth-of-type(5)");
//x.style.color="red";

//var x = document.querySelectorAll(".mouse");
//console.log(x);

//var x = document.querySelectorAll("nav a");
//console.log(x);

//==========================================================================
                       //azay amask Attribute 
                       //1-getAttribute==>عملية استراجع
                       //2-setAttribute==> add attributes (creat , edat)
//==========================================================================
 //var x = document.querySelector(".lion").getAttribute("placeholder");
//console.log(x);
//document.querySelector(".omar").setAttribute("maxlength" , "30")
//document.querySelector(".omar").setAttribute("placeholder" , "enter your email")
//document.querySelector(".omar").setAttribute("placeholder" , x)
//==========================================================================
//==========================================================================
//==========================================================================
//========>عشان امسك لاب 
//1-parentelement
//2-parentnode
//var x = document.querySelector("#demo");
//console.log(x.parentNode.parentElement.parentElement);
//x.parentNode.parentElement.parentElement.style.backgroundColor="green";
//==========================================================================
//children===> امسكالاطفال
 //var x = document.querySelector("#lion");
// console.log(x.children);
//console.log(x.children[0]);
//x[1].style.color="red";
//===========================================================================
                     //aazay amask button  
//===========================================================================
//==========================================================================
/*document.querySelector("#demo").onclick=function()
{
    alert("123");
}
*/
//addEventListener====>button
/*document.querySelector("#demo").addEventListener("click",getdData)

function getdData(event){

    //alert("4444");
    event.target.style.background="red";
    event.target.style.color="#fff";
    event.target.innerHTML="hiiï";
    
;}
*/

/*
document.querySelector("#demo").addEventListener("submit",function(event){
    console.log(12222);
    event.preventDefault();//==return false
})
*/
//===========================================================================
//===========================================================================
                            //creat element use java
//===========================================================================
// create element
//<h2 id="pin" class="hello"> hiii </h2>

//var myDiv =document.createElement("h2");
/*myDiv.id="pen";
myDiv.className="hello";
myDiv.innerHTML="hiiiii";

//document.body.append(myDiv);
 //document.querySelector(".test").append(myDiv);
var myElement=document.querySelector(".test")
myElement .insertBefore(myDiv, myElement.children[0]);


*/

 /*creat element
  <div class="father">
    <h2 id="pin" class="hello"> hiii </h2>

  </div>
*/
 /* var myDiv =document.createElement("h2");
myDiv.id="pen";
myDiv.className="hello";
myDiv.innerHTML="hiiiii";

var parentElement=document.createElement("div");
parentElement.className="father";
parentElement.append("myDiv");
document.querySelector(".test").append(myDiv);
myElement .insertBefore(myDiv, myElement.children[0]);
*/
//============================================================
//============================================================
//============================================================
 /* document.querySelector("#red").onclick=function()
{
   document.querySelector("#demo").style.color="red";
}

document.querySelector("#yellow").onclick=function()
{
  document.querySelector("#demo").style.color="yellow";
}

document.querySelector("#green").onclick=function()
{
  document.querySelector("#demo").style.color="green";
}
*/
//==============================================================

 /*
 document.querySelectorAll(".pen").forEach(function(item) {

  item.onclick=function()
  {
    document.querySelector("#demo").style.color=item.dataset.color;
    document.querySelector("#demo").style.textAlign=item.dataset.align;
  
  }
})
*/
document.querySelector("#form-vaildd").addEventListener("sumbit", function(event){

  var works= document.querySelector("#works").value;
  var result=document.querySelector("#result");


  var myLi=document.createElement("li");
  myLi.innerHTML= works;
  result.append(myLi);
  document.querySelector("#works").value = '';
  event.preventDefault();

})