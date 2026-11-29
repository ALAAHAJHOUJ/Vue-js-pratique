<script setup>
import { onMounted } from "vue";

const socket=io("http://localhost:4000")


const Envoyer=()=>{
 if(document.getElementById("me22").value.trim()=="") return   
 socket.emit("message",document.getElementById("me22").value)

}


const Envoyer1=()=>{
     socket.emit("message","Typing...")
}


const Envoyer2=()=>{
     socket.emit("message","")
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
    <div   class="border-black border flex justify-center flex-wrap items-center gap-4 w-[400px] h-[400px] ">
         <input @blur="Envoyer2" @focus="Envoyer1" id="me22" type="text" class="border-black border w-[70%] h-[50px] rounded-[10px] box-border pl-5 " placeholder="Enter value">
         <button @click="Envoyer" class="bg-blue-500 text-white w-[120px] h-[50px] rounded-[10px] flex justify-center items-center hover:bg-blue-300 cursor-pointer" >Send</button>
         <div id="me11" class="w-full h-[90px] flex justify-center items-center text-center"></div>
    </div>

    <!--comp2 :valeur1="{name:'hajhouj'}"></comp2-->    
</template>


<style>
</style>