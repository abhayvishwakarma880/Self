// 3. Working with Local Storage
// local Storage -> ye ek aisa space hai browser ke pass jisme tum data store krdo to data stored  hi rhta hai aap chahe to browser bnd kr do, refresh kr do, ya kuch bhi kr do , apka data stored rhega jb tk aap khud se delete na kr de

// local storage pure browser ka hota hai ya website ka , localstorage hota to browser ka part hai pr data store ye website ke nam se krta hai

// EK aisa button bnao jisase aap user block kr do ab jb bhi wo website khole use screen pr blocked dikhe, nhi to website dikhe, nhi to website show ho and ek button jisase wo unblock ho

const block = document.querySelector('#block');
const unblock = document.querySelector('#unblock');

block.addEventListener("click", function(){
  localStorage.setItem("block", true);
  show();
})

unblock.addEventListener("click", function(){
  localStorage.setItem("block", false);
  show();
})

function show(){
  if (localStorage.getItem("block") === 'false'){
    document.querySelector("#show").textContent = "Not Blocked"
  }
  else{
    document.querySelector("#show").textContent = "Blocked"
  }
}
show();