let scene;
let snowman;


window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene")
  snowmanBody = document.getElementById("snowman-body");
  snowman.a = 0;
  snowman.da = 1;

snowman.addEventListener("mouseenter", function(){
     snowman.rotate = true
   })

   snowman.addEventListener("mouseleave", function(){
     snowman.rotate = false
   })
  
      
  loop();
})

function loop(){
   if(snowman.rotate){
    snowman.x += snowman.dx;
    snowman.setAttribute("rotation",{x:0, y: snowman.a, z:0});
  }

    
  window.requestAnimationFrame(loop);
}