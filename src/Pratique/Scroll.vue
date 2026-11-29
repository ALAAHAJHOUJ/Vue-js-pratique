<script setup>
 import { ref } from "vue";
 import { motion } from "motion-v";

 const Liste1=ref(["element1","element2","element3"])
 const active = ref(0);
</script>


<template>
  <div class="bg-[#696868eb] rounded-[10px] w-[800px] h-[100px] flex justify-center items-center gap-3 z-20">
     <div v-for="(item,i) in Liste1"  @click="active=i" :key="item" class="text-white cursor-pointer relative rounded-[10px] flex justify-center items-center w-[100px] h-[50px]">
        {{item}}

        <motion.div
            v-if="active === i"
            layoutId="active"
            class="background"
        />
     </div>
  </div>
</template>

<style scoped>
.background{
  position: absolute;
  inset: 0;
  background: #ede9e9;
  border-radius: 10px;
  z-index: -100;
}
</style>

