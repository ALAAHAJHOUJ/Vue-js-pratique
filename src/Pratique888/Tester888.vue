<script setup>
import { onUpdated, ref } from "vue";


const Liste=ref([])
const Recuperer=()=>{
  fetch("http://localhost:4000/tester7771/")
  .then((res)=>{
        const head=res.headers.get("Content-Type");
        if (head?.includes("application/json")) {
            return res.json();
        } else {
            return res.text();
        }
   })
   .then((res)=>{
      console.log(res)
      Liste.value=res
   })
   .catch((err)=>{
      console.log(err)
   })
}


onUpdated(()=>{
    console.log(Liste.value)
})

</script>


<template>
    <div @click="Recuperer" class="border-black border w-[300px] h-[300px] flex flex-col justify-center items-center gap-3">
         <div v-for="element in Liste" :key="element.id" class="bg-green-500 text-white rounded-[10px] p-5">
            {{
                element.propr1+","+element.propr2
            }}
         </div>
    </div>
</template>