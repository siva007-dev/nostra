

let offer = document.getElementById("offer")
let clsbtn =document.getElementById("clsbtn")

clsbtn.addEventListener("click",function(){
    offer.style.display="none"
})


const products = [
    {
        id:1,
        name:"Floral Summer Shirt",
        src:"product/f1.jpg",
        desc:"",
        price:220,
        tags:["new","blue","summer"]
    },
     {
        id:2,
        name:"Summer Green",
        src:"./product/f2.jpg",
        desc:"",
        price:260,
        tags:["new","green","beach"]
    },

    {
        id:3,
        name:"Party Floral Shirt",
        src:"./product/f3.jpg",
        desc:"",
        price:399,
        tags:["old","red","party"]
    },

    {
        id:4,
        name:"Floral Summer Shirt",
        src:"./product/f4.jpg",
        desc:"",
        price:399,
        tags:["old","white","beach"]
    },
    {
        id:5,
        name:"Beach Shirt",
        src:"./product/f5.jpg",
        desc:"",
        price:579,
        tags:["old","white","beach"]
    }
,
    {
        id:6,
        name:"Shirt Party Red",
        src:"./product/f6.jpg",
        desc:"",
        price:579,
        tags:["old","red","party"]
    },

    {
        id:7,
        name:"Party Floral Shirt",
        src:"./product/f1.jpg",
        desc:"",
        price:399,
        tags:["old","red","party"]
    },
    {
        id:8,
        name:"Shirt Party Red",
        src:"./product/f2.jpg",
        desc:"",
        price:579,
        tags:["old","red","party"]
    },
    {
        id:9,
        name:"Floral Summer Shirt",
        src:"./product/f3.jpg",
        desc:"",
        price:220,
        tags:["new","blue","summer"]
    },
    
]


let container = document.querySelector(".products")
products.forEach((product) =>{
    let createitem = document.createElement("div")
    createitem.classList.add("product")
    createitem.innerHTML=`<img style="width:20vw;" src="img/${product.src}">
    <h1>${product.name}</h1>
    <p>₹ ${product.price}</p>
    <tags style="visibility:hidden;">${product.tags}</tags>`

    container.appendChild(createitem)
})

var filterlist=[]
var tags = document.getElementsByName("tags")
console.log(tags)

tags.forEach((tag)=>{
    tag.addEventListener("change",(e)=>{

        if(e.target.checked)
            {
            filterlist.push(e.target.value)
            console.log(filterlist)
            update()
    
        }
        else{
            filterlist=filterlist.filter(item => item !== e.target.value)
            update()
        }
    })
})

function update(){

var productList=document.querySelectorAll(".product")
for(var i=0;i<productList.length;i++){
    var check=false
    var product = productList[i]
    console.log(product)
    var temp= product.querySelector("tags").innerHTML

    let tempfilterarray =temp.split(',');

    console.log("tempfilter "+tempfilterarray)
    console.log("filterlist "+filterlist)

    filterlist.forEach((j)=>{
        tempfilterarray.forEach((i)=>{
            if(j==i){
                check=true
            }
        })
    })

    if(!check && filterlist.length>0){
        product.style.display="none"
    }
    else{
        product.style.display="block"
    }
};
}