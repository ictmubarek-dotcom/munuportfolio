let currentLanguage="en";


const langBtn=document.getElementById("langBtn");


langBtn.addEventListener("click",()=>{


if(currentLanguage==="en"){

currentLanguage="am";

}else{

currentLanguage="en";

}


changeLanguage();


});



function changeLanguage(){


document.querySelectorAll("[data-en]").forEach(element=>{


element.textContent =
element.getAttribute(`data-${currentLanguage}`);


});


}