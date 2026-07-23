const elements =
document.querySelectorAll(
".template-card,.market-card,.contact-card"
);


const observer =
new IntersectionObserver((entries)=>{


entries.forEach(entry=>{


if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform="translateY(0)";

}


});


},{
threshold:.15
});


elements.forEach(el=>{

observer.observe(el);

});