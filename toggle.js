const body=document.body;
const lightbut=document.getElementById("light-mode");
const darkbut=document.getElementById("dark-mode");


lightbut.addEventListener("click",()=> SetTheme("light"))
darkbut.addEventListener("click", ()=> SetTheme("dark"))
const SetTheme = (theme) => {
    if(theme==="dark"){
      body.classList.add("dark");
    }
    else{
      body.classList.remove("dark");
    }
}