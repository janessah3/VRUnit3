let scene;
let mySnowman;


window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene")
  mySnowman = document.getElementById("mySnowman");
  mySnowman.r = -45;
  mySnowman.dr = 1;

   mySnowman.addEventListener("mouseenter", function(){
     this.rotate = true
   })

   mySnowman.addEventListener("mouseleave", function(){
     this.rotate = false
   })
  loop();
})

function loop(){
   if(mySnowman.rotate){
    mySnowman.r += mySnowman.dr;
    mySnowman.setAttribute("rotation",{x:0, y: mySnowman.r, z:0});
  }

    
  window.requestAnimationFrame(loop);
}