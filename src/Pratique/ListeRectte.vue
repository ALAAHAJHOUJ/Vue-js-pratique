<script setup>
import { onMounted, ref } from "vue";



const Liste=ref([1,2,3,4,5])

const Ajouter=()=>{
   let dernierElement=Liste.value[Liste.value.length-1]

   for(let i=0;i<5;i++){
      Liste.value.push(++dernierElement)
   }


}  




</script>


<template>

  <div @click="Ajouter" id="mee">

       <div  v-for="element of Liste" :key="element" :class="'bg-green-500 border-black border text-white flex justify-center items-center '+ ([1,2,3,4,5].includes(element)? ' class1' : '')">
           {{element}}
       </div>

  </div>

</template>



<style scoped>
#mee{
    width: 500px;
    min-height: 500px;
    display: grid;
    grid-template-columns: repeat(5,100px);
    grid-template-rows: 100px;
    
}


.class1{
 font-weight: 600;
 font-size: 25px;
}



</style>