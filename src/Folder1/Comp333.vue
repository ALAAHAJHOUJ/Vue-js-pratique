<script setup>
import { onMounted } from "vue"


const Liste=[0,1,2,3,4,5,6,7,8,9,10,11]


onMounted(()=>{
    const taille=document.getElementsByClassName("element1").length;
    const element=document.getElementsByClassName("element1");

    for(let i=0;i<taille;i++){
        element[i].style.transform=`translate(-50%,0%) rotate(${i*30}deg)`
    }
})
</script>




<template>
    <div class="border-black border w-[300px] h-[300px] rounded-[50%] relative ">
          <div class="w-[10px] h-[10px] z-40 rounded-[50%] bg-black absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]">
            
          </div>
          <div class="absolute left-[50%] top-[20px] bg-black w-[1.4px] h-[130px]">

          </div>

          <div class="absolute left-[50%] top-[60px] bg-red-500 w-[1.4px] h-[90px]">

          </div>

          <div v-for="item in Liste" :key="item" class=" w-[20px] h-[50%] left-[50%] element1 absolute">

          </div>
    </div>
</template>