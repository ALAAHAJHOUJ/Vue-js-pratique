<script setup>
import { onMounted, ref } from "vue";

const socket=io("http://localhost:4000")
const valeur=ref("")

const Envoyer=()=>{
 if(document.getElementById("me22").value.trim()==""||document.getElementById("me22").value.length>=12) return   
 valeur.value=document.getElementById("me22").value
 socket.emit("message",document.getElementById("me22").value)

}


const Envoyer1=()=>{
     socket.emit("message","Typing...")
}


const Envoyer2=(e)=>{
     socket.emit("message",valeur.value)
}



onMounted(()=>{
   socket.on("connection")

   socket.on("message",(data)=>{
      console.log(data)
      document.getElementById("me333").innerText=data
   })

})



</script>


<template>
   <div class="border-black border w-[300px] h-[300px] flex justify-center items-center gap-4 flex-wrap">
        <div class="w-full text-center " id="me333"></div>
        <input @focus="Envoyer1" @blur="Envoyer2" id="me22" type="text" class="border-black border w-[80%] h-[50px] rounded-[10px] box-border pl-3" placeholder="Enter Value">
        <button @click="Envoyer" class="bg-blue-500 hover:bg-blue-200 text-white w-[120px] h-[50px] cursor-pointer rounded-[10px]">Send</button>
   </div>
</template>

