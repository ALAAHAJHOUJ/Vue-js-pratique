<script setup>
import { ref } from "vue";

const ref1=ref()
const ref2=ref(true)


const Afficher=()=>{
    if(ref2.value==false) return 
    ref2.value=false
    const promise1=new Promise((res,rej)=>{
        setTimeout(() => {
            res("hey")
        }, 3000);
    })

    promise1.then((res)=>{ref1.value.innerText+=res;console.log("heyhey")})
            .catch((err)=>{console.log(err)})
}
</script>



<template>
  <div @click="Afficher" ref="ref1" class="border-black border w-[300px] h-[300px] flex justify-center items-center">
    
  </div>
</template>