<script setup>


import Comp1 from './Folder1/App9817.vue'
import Comp2 from './Pratique/Comp888.vue'


const Liste=["/inscription","/tester77","/tester","/Login","/ListeRecttes","/Game","/ListeExemple7771"]

</script>

<template>
   <div class="w-full flex justify-center items-center gap-3.5 flex-wrap mb-3">
     <router-link class="bg-blue-400 hover:bg-blue-200 text-white rounded-[10px] w-[120px] h-[50px] flex justify-center items-center" v-for="element of Liste" :key="element" :to="element">
       {{element}}
     </router-link>
   </div>
  
   <router-view />
</template>



<style scoped>
  .class11{
     text-align: center;
  }


  #mee1{
      background:gray;
      width:400px;
      height: 90px;
      display: flex;
      justify-content: center;
      gap: 20px;
      align-items: center;
      border-radius: 10px;
  }
</style>
