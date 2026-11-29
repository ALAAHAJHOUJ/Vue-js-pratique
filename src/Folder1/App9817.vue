<script setup>
import { onMounted, ref } from "vue"


const props=defineProps(["prop1","objet","callback"])
const Liste=ref([])
const Afficher=ref(false)
const valeur=ref("")


const Tester=()=>{
   props.callback("hey hey")
}

const Envoyer=()=>{
     if(document.getElementById("inp").value.trim()=="") return Liste.value=[]
     fetch("http://localhost:4000/GetUsers/"+document.getElementById("inp").value)
     .then((res)=>{console.log(res);return res.json()})
     .then((res)=>{console.log(res);
                   Liste.value=res;
                   if(res.length==0){
                     Afficher.value=false
                   }else {
                     Afficher.value=true
                   }
      })
     .catch((err)=>{console.error(err)})
}

onMounted(()=>{
    window.addEventListener("click",(e)=>{
         const taille=document.getElementsByClassName("ele").length;

         for(let i=0;i<taille;i++){
            if(document.getElementsByClassName("ele")[i]==e.target) return
         }

         if(e.target==document.getElementsByClassName("me33")[0]) return

         Afficher.value=false

    })
})

const changer1=(valeur1)=>{
    valeur.value=valeur1
}

</script>


<template>
    <div class="w-full text-center">
        {{valeur}}
    </div>
    <div class=" flex justify-center items-center gap-3 w-[300px] h-[300px]">
         <div class="w-[80%] h-[50px] relative">
             <input autocomplete="false" id="inp" @input="Envoyer" type="text" class="absolute box-border pl-4 top-0 right-0 w-full h-full rounded-[10px] border border-black">
             <div id="me33" v-if="Afficher" class="border-black border w-full min-h-[50px] absolute top-[50px] box-border p-3">
                <div  class="w-full ele h-[50px] hover:bg-[#dcdadaa5] rounded-[10px] text-center flex justify-center items-center" v-for="item in Liste "  :key="item.id" @click="()=>changer1(item.username)">
                   User:{{item.username}}
                </div>
             </div>
         </div>
    </div>
</template>