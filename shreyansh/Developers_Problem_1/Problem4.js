// 4. blocking scroll until something happens
const hide = document.querySelector("#hide");
hide.addEventListener("click", function(){
  document.body.classList.toggle("overflow-hidden")
})
