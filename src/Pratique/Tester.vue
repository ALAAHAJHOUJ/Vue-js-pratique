<script setup>
import { ref } from "vue"

const ref1=ref()


const Envoyer=async()=>{
    try {
       const resultat1=await fetch("http://localhost:8080/GetExemple/"+ref1.value.value)

       console.log(resultat1)
       
       if(resultat1.headers.get("Content-Type").includes("application/json")){
           const data=await resultat1.json()

           console.log(data)
       }else {
           const data=await resultat1.text()

           console.log(data)
       }
    } catch (error) {
        console.log(error)
    }
}
</script>


<template>
  <div class="border-black border w-[300px] h-[300px] flex flex-wrap justify-center items-center">
     <input ref="ref1" type="text" class="border-black border w-[80%] h-[50px] rounded-[10px] box-border pl-3" placeholder="Enter a value">
     <button @click="Envoyer" class="bg-blue-500 text-white rounded-[10px] p-4 font-bold hover:bg-blue-300 cursor-pointer">Envoyer</button>
  </div>
</template>