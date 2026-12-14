<script setup>
import { ref } from "vue";
import Tester22 from './Tester22.vue'


const ref1=ref(new Date())


</script>



<template>
    <div @click="changer" class="bg-blue-500 text-white rounded-[10px] p-4 cursor-pointer hover:bg-blue-200">
         Test 
    </div>
    <Tester22 :value1=ref1></Tester22>
</template>