// Async JS

// kahani suno hubaani suno

// setTimeout - setTimeout ka code kuchh der bad chlega 
setTimeout(function () {
  console.log("abhay")
}, 3000)

// setInterval - iska code kuchh der bad chalata hai bar bar ek particular interval time me

var count = 0;
const hmaraInterval = setInterval(function () {
  count++;
  console.log(count);
  if(count === 4){
    clearInterval(hmaraInterval)
  }
},1000)

// 23:31 dekh liye hai


// Fetch API - ye kisi aur ka URL(API) pr ja kr kuchh data layega ya data hmare paas se us URL pe lekar jayega

// Axios - (or other HTTP library) - ye bhi whi krega jo fetch krta hai bs ye thoda developer friendly hai

// promise - ye janab ke ander jo code likhoge wo apna kam krega aur ye khud side stack me chla jayega us code ko lekar aur jb ander se code ke resolve kiya jayega tb ye chalenge 