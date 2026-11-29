<script setup>
import { ref } from "vue";


const Liste=ref([1,2,3])
const valeur=ref("")
const Ajouter=()=>{
    Liste.value.push(Liste.value[Liste.value.length-1]+1)
}

const Tester=()=>{
  valeur.value=valeur.value==""?"10px":""
  const taille=document.getElementsByClassName("element11").length;
  const element=document.getElementsByClassName("element11");
  for(let i=0;i<taille;i++){
     element[i].style.fontSize=valeur.value
  }
}

</script>



<template>
 <div @mouseleave="Tester" @click="Ajouter" id="me111" class="border-black border w-[300px] min-h-[300px]">
     <div  v-for="(element,index) in Liste" :key="index" class="bg-green-500 element11 text-white rounded-[10px] flex justify-center items-center">
        {{element}}
     </div>
 </div>

</template>


<style scoped>


</style>