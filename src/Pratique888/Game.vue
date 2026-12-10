<script setup>
import { onMounted, ref } from "vue";


const ref1=ref()
const ref11=ref()
const ref22=ref()

const verticale={
    status:false,
    bas:true
}

const horizontale={
    status:true,
    droite:true
}


const Commencer=()=>{
   let positionX=0
   let positionY=0
   let finis=false
   const objet={
     foodX:360,
     foodY:360
   }

 

   setInterval(() => {
      if(finis) return
      if(positionX<0||positionY<0||positionX>=400||positionY>=400) {
         finis=true
         ref11.value.innerHTML="<span style='color:white;position:absolute;top:50%;left:50%;transform:translate(-50%,-50%)'>GAME OVER</span>"
         return 
      }


      if(verticale.status){
        
            if(verticale.bas){
                positionY+=20
            }else{
                positionY-=20
            }
            ref1.value.style.top=`${positionY}px`
            if(positionX==objet.foodX && positionY==objet.foodY){  //un nombre entier entre 20 et 360
                objet.foodX=Math.floor(Math.random()*9+1)*20
                objet.foodY=Math.floor(Math.random()*9+1)*20
            }

            ref22.value.style.left=`${objet.foodX}px`
            ref22.value.style.top=`${objet.foodY}px`

      }else {
            if(horizontale.droite){
                positionX+=20
            }else{
                positionX-=20
            }
            ref1.value.style.left=`${positionX}px`
            if(positionX==objet.foodX && positionY==objet.foodY){
               objet.foodX=Math.floor(Math.random()*9+1)*20
               objet.foodY=Math.floor(Math.random()*9+1)*20
            }

            ref22.value.style.left=`${objet.foodX}px`
            ref22.value.style.top=`${objet.foodY}px`
        }
     
   }, 100);
}

onMounted(()=>{
    window.addEventListener("keydown",(e)=>{
        if(e.key=="ArrowUp"){
            horizontale.status=false;
            verticale.status=true;
            verticale.bas=false
        }else if(e.key=="ArrowDown"){
            horizontale.status=false;
            verticale.status=true;
            verticale.bas=true
        }else if(e.key=="ArrowRight"){
            horizontale.status=true;
            verticale.status=false;
            horizontale.droite=true
        }else if(e.key=="ArrowLeft"){
            horizontale.status=true;
            verticale.status=false;
            horizontale.droite=false
        }
    })
})

</script>


<template>

    <button  @click="Commencer" class="bg-blue-500 rounded-[10px] text-white p-4 mb-3 hover:bg-blue-200 cursor-pointer">Start</button>
    <div class="bg-black w-[400px] overflow-hidden h-[400px] relative z-10" ref="ref11">
        <div ref="ref1" class="w-[20px] h-[20px] bg-red-500 absolute">

        </div>


        <div ref="ref22" class="w-[20px] h-[20px] bg-green-400 absolute -z-10 top-[360px] left-[360px]">

        </div>
    </div>
        
</template>