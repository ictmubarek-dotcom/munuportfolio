const themeBtn = document.getElementById("themeBtn");


const savedTheme = localStorage.getItem("galabi-theme");


if(savedTheme){

    document.body.setAttribute("data-theme", savedTheme);

}



themeBtn.addEventListener("click",()=>{


    const current = document.body.getAttribute("data-theme");


    if(current === "dark"){


        document.body.setAttribute("data-theme","light");

        themeBtn.innerHTML="☀️";

        localStorage.setItem("galabi-theme","light");


    }else{


        document.body.setAttribute("data-theme","dark");

        themeBtn.innerHTML="🌙";

        localStorage.setItem("galabi-theme","dark");


    }


});