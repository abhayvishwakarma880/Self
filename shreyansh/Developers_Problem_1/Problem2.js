// 2. Handing Asynchronus Operations
// ek button banao and us button ke click pr aapko ek user lekar aana hai random tareeke se and use add krna hai DOM me 

const getuser = document.querySelector('#getuser');
function getNewUser () {
  fetch(`https://randomuser.me/api/`)
  .then(raw => raw.json())
  .then(result => {
    const { name, email, gender,picture } = result.results[0];
    document.querySelector('#parent').innerHTML += `
    <div class="card w-64 p-4 rounded-xl bg-zinc-700">
          <div class="w-20 h-20 bg-zinc-500 rounded-2xl mb-3">
            <img src="${picture.large}" class="w-full h-full fit-cover rounded-2xl" alt="">
          </div>
          <h3 class="font-semibold text-2xl">${name.title} ${name.first}</h3>
          <h3 class="text-sm font-semibold opacity-60">${gender}</h3>
          <h6 class="text-sm font-semibold opacity-60">${email}</h6>
          <p class="mt-5 text-xs font-semibold opacity-80">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Vel dolores
            ullam quis fugiat commodi repudiand
          </p>
        </div>
  `
  })
}

getuser.addEventListener("click", function(){
  getNewUser()
})