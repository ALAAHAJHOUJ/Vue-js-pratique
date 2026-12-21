<script setup>
import { onMounted, ref } from "vue";

let  finito=false
const Liste=ref([{id:1,positionX:0,positionY:0}])

    const Depl={
        verticale:{
             status:false,
             bas:true
        },
        horizontale:{
             status:true,
             droite:true
        }

    }


const commencer=()=>{


    let positionX=0
    let positionY=0

    interval=setInterval(() => {
         /*if(Liste.value.length==2)
            {
                console.log(Liste.value.length)
                Liste.value[1].positionX=positionX;
                Liste.value[1].positionY=positionY;
            }*/
         if(finito==true) return 
         if(Depl.horizontale.status){
             if(Depl.horizontale.droite){
                positionX+=20
             }else {
                positionX-=20
             }
             
             Liste.value[0].positionX=positionX
             
         }else {
            
             if(Depl.verticale.bas){
                positionY+=20
             }else {
                positionY-=20
             }

             Liste.value[0].positionY=positionY
         }
         console.log("X:"+positionX+",Y:"+positionY)
    }, 500);
}


onMounted(()=>{
    window.addEventListener("keydown",(e)=>{

        
        switch(e.key){
            case "ArrowDown":  Depl.horizontale.status=false;Depl.verticale.status=true;Depl.verticale.bas=true;break;

            case "ArrowUp": Depl.horizontale.status=false;Depl.verticale.status=true;Depl.verticale.bas=false;break;
                
            case "ArrowLeft":  Depl.horizontale.status=true;Depl.verticale.status=false;Depl.horizontale.droite=false;break;

            case "ArrowRight": Depl.horizontale.status=true;Depl.verticale.status=false;Depl.horizontale.droite=true;break;

           
        }

        
    })

    let faire=true

    window.addEventListener("keydown",(e)=>{
       
        if(e.key==" "){
            if(Liste.value.length==1)
              Liste.value.push({positionX:0,positionY:0,id:2})
            else 
              Liste.value.push({
                id:Liste.value[Liste.value.length-1].id+1,
                positionX:  Liste.value[Liste.value.length-1].positionX+20,
                positionY:  Liste.value[Liste.value.length-1].positionY+20
              })
            faire=false
            
        }
    })
})

const Arreter=()=>{
    finito=true
}


</script>


<template>

  <button id="ele" @click="commencer"  class="bg-blue-500 hover:bg-blue-200  overflow-hidden  text-white rounded-[10px] p-3.5 mb-3 cursor-pointer">Start</button>
  <div @dblclick="Arreter" class=" w-[400px] h-[400px] bg-black relative overflow-hidden">
     <div v-for="element in Liste" :key="element.id" :style="{ left:element.positionX+'px',top:element.positionY+'px'}" class="bg-green-500 w-[20px] h-[20px] absolute">

     </div>
     
  </div>
</template>