<script setup>
import { ref } from "vue";

const element1=ref()
const element2=ref()
const role=ref("")

const Envoyer=async()=>{
   for(let i=0;i<2;i++){
     if(document.getElementsByClassName("me121")[i].checked){
        role.value=document.getElementsByClassName("me121")[i].value
     }
   }

   

   try {
        const resultat1=await fetch("http://localhost:8080/inscription",
        {method:"POST",
        body:JSON.stringify({username:element1.value.value,password:element2.value.value,role:role.value}),
        headers:{
            "Content-Type": "application/json",
        }})
  
        console.log(resultat1)
        const contentType = resultat1.headers.get("Content-Type");

        if (contentType?.includes("application/json")) {
            const data = await resultat1.json();
            console.log(data)
        } else {
            const data = await resultat1.text();
            console.log(data)
        }

   } catch (error) {
        console.log(error)
   }
    


}



</script>



<template>
   <div id="me" style="box-shadow: 0px -2px 23px 5px rgba(0, 0, 0, 0.25)" class="border-[1px] border-[#acacac] w-[400px] h-[500px]  rounded-[10px] overflow-hidden">
       <div class="w-full bg-[#39659F] flex justify-center items-center text-white text-[40px]">Inscription</div>
       <div class="w-full bg-[#F2EDED] flex justify-start flex-col items-center gap-3 box-border pt-[70px]">
           <input ref="element1" type="text" class="border-[1px] border-[#C1BABA] w-[70%] h-[50px] rounded-[10px] box-border pl-3 placeholder:text-[#aea8a8]" placeholder="Entrer votre Username">
           <input ref="element2" type="password" class="border-[1px] border-[#C1BABA] w-[70%] h-[50px] rounded-[10px] box-border pl-3 placeholder:text-[#aea8a8]" placeholder="Entrer votre Password">
           <div class="w-full flex justify-center items-center gap-6">
                <label>
                    <input class="me121"  type="radio" name="choix" value="User" checked>
                    User
                </label>

                <label>
                    <input class="me121" type="radio" name="choix" value="Admin">
                    Admin
                </label>
           </div>

           <button @click="Envoyer" class="bg-[#39659F] rounded-[10px] text-white w-[120px] h-[50px] flex justify-center items-center font-bold mt-5 cursor-pointer hover:bg-[#9797f3]">Envoi</button>
       
       </div>

   </div>
</template>



<style scoped>
#me{
 display: grid;
 grid-template-rows: 100px auto;
}
</style>