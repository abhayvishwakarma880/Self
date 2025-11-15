// 5. custom tooltip

const hide = document.querySelector("#hide")
hide.addEventListener("mouseenter", function(){
  document.querySelector(".tooltip").style.display = "initial"
})

hide.addEventListener("mouseleave", function(){
  document.querySelector(".tooltip").style.display = "none"
})