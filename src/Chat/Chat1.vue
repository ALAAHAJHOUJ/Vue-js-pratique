<script setup>
import { onMounted, ref } from "vue";

const socket=io("http://localhost:4000")
const valeur=ref("")

const Envoyer1=()=>{
     socket.emit("message","Typing...")
}


const Envoyer2=(e)=>{
     socket.emit("message",valeur.value)
}

const EnvoyerData=()=>{
     valeur.value=document.getElementById("inp").value
     socket.emit("message",document.getElementById("inp").value)
}


onMounted(()=>{
   socket.on("connection")

   socket.on("message",(data)=>{
      console.log(data)
      document.getElementById("me11").innerText=data
   })

})
</script>


<template>
    <div class="w-full text-center" id="me11">
        
    </div>
    <div class="border-black border w-[300px] h-[300px] flex justify-center flex-wrap items-center">
        <input id="inp" @blur="Envoyer2" @focus="Envoyer1" type="text" class="border-black border w-[80%] h-[40px] rounded-[10px] box-border pl-3" placeholder="Enter A text">
        <button @click="EnvoyerData" class="bg-blue-500 font-bold hover:bg-blue-200 cursor-pointer text-white w-[120px] h-[50px] flex justify-center items-center rounded-[10px]">Envoyer</button>
    </div>
</template>