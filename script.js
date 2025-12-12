let offer = document.getElementById("offer")
let clsbtn =document.getElementById("clsbtn")

clsbtn.addEventListener("click",function(){
    offer.style.display="none"
})


let sidenav =document.querySelector(".navbar-menu-toggle")
let sidenavbar =document.querySelector(".side-navbar")
let sidenavclose =document.querySelector("#side-navbar-close")


sidenav.addEventListener("click",function(){
    sidenavbar.style.marginLeft=0
})

sidenavclose.addEventListener("click",function(){

    sidenavbar.style.marginLeft="-60%";
})


var sliderleftbutton = document.getElementById("slider-left-activate")
var sliderrightbutton =document.getElementById("slider-right-activate")
var sliderimage= document.querySelector(".slider-image-container")
var slidermargin=0


sliderrightbutton.addEventListener("click",

function(){
    slidermargin=slidermargin+100

    if(slidermargin>200)
    {
        slidermargin=0
        sliderimage.style.marginLeft=0;
    }
    else{
        sliderimage.style.marginLeft="-"+slidermargin+"vw";
    }
    
}
)

sliderleftbutton.addEventListener("click",

function(){

    if(slidermargin==0)
    {
       
        slidermargin=200
        sliderimage.style.marginLeft="-"+slidermargin+"vw";
    }
    else{

        slidermargin=slidermargin-100
    sliderimage.style.marginLeft="-"+slidermargin+"vw";
    }
    
}
)


let likebuttons =document.querySelectorAll(".like-button")

likebuttons.forEach((btn)=>{
    btn.addEventListener("click",function(e){
        
        if(e.target.src.indexOf("blackheart")>0){

            e.target.src="./Images/roseheart.png.png"
        }
        else{
            e.target.src="./Images/blackheart.png.png"
        }
    })
})