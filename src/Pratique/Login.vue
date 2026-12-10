<script setup>
import { onMounted, onUpdated, ref } from "vue"
import Tester from './Tester.vue'


const element1=ref()
const element2=ref()
const Errors=ref({})
const button=ref()

const Envoyer=async()=>{
     if(!Valider()){
        return 
     }
     
     try {
        const resultat1=await fetch("http://localhost:8080/Login",
        {
            method:"POST",body:JSON.stringify({username:element1.value.value,password:element2.value.value}),
            headers:{"Content-Type": "application/json"}
        }
        
        )

      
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

const Valider=()=>{
  let valide=true
  Errors.value={}
  if(element1.value.value.trim()==""){
       Errors.value={...Errors.value,champs1:"ce champs est requis"}
       valide=false
  }else if(element1.value.value.length<7){
      Errors.value={...Errors.value,"champs1":"taille min est 7"}
      valide=false
  }


  if(element2.value.value.trim()==""){
       Errors.value={...Errors.value,champs2:"ce champs est requis"}
       valide=false
  }else if(element2.value.value.length<7){
      Errors.value={...Errors.value,"champs2":"taille min est 7"}
      valide=false
  }


return valide


}





onMounted(()=>{
    window.addEventListener('keydown',(e)=>{
         if(e.key=="Enter"){
            Envoyer()
         }
    })
})



</script>


<template>
   
   <div id="me" class="border-[1px] class1 border-[#acacac] w-[400px] h-[500px]   rounded-[10px] overflow-hidden">
       <div class="w-full bg-[#39659F]  flex justify-center items-center text-white text-[40px]">Login</div>
       <div class="w-full bg-[#F2EDED] flex justify-start flex-col items-center gap-3 box-border pt-[70px]">
           <input  ref="element1" type="text" class="border-[1px] border-[#C1BABA] w-[70%] h-[50px] rounded-[10px] box-border pl-3 placeholder:text-[#aea8a8]" placeholder="Entrer votre Username">
           <span class="text-red-500">
              {{Errors.champs1!=undefined?Errors.champs1:""}}
           </span>
           <input ref="element2" type="text" class="border-[1px] border-[#C1BABA] w-[70%] h-[50px] rounded-[10px] box-border pl-3 placeholder:text-[#aea8a8]" placeholder="Entrer votre Password">
           <span class="text-red-500">
              {{Errors.champs2!=undefined?Errors.champs2:""}}
           </span>
           <button ref="button" @click="Valider" class="bg-[#39659F] rounded-[10px] text-white w-[120px] h-[50px] flex justify-center items-center font-bold mt-5 cursor-pointer hover:bg-[#9797f3]">Envoi</button>
       
       </div>
      
   </div>
</template>

<style scoped>
.class1{
    display: grid;
    grid-template-rows: 100px auto;
}
</style>