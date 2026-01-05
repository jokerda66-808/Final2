let mainrobot=document.getElementsByClassName('mainrobot'); 
let sound= document.getElementById('Sound'); 
anime({
  targets:'.mainrobot', 
  translateY:[900,0],
  scale:[2,1], 
  duration: 500,
  easing:'easeInOutQuad', 
  transition:'all 1.5s ease',
  opacity:[0,1],
}); 
window.onclick= function () {
  sound.play();
}
const card = document.getElementById("card");

card.addEventListener("click", () => {
  card.classList.toggle("active");
});
const stade = document.getElementById("sta");

stade.addEventListener("click", () => {
  stade.classList.toggle("active");
});
const facto = document.getElementById("fact");

facto.addEventListener("click", () => {
  facto.classList.toggle("active");
});
const gaming = document.getElementById("gami");

gaming.addEventListener("click", () => {
  gaming.classList.toggle("active");
});
