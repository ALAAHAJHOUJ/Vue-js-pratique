<script setup>
import { ref } from "vue";

const Liste=ref([1,2,3])

const Ajouter=()=>{
    Liste.value.push(Liste.value[Liste.value.length-1]+1)
}
</script>


<template>
    <div @click="Ajouter" class="me1">
        <div class="bg-green-500 text-white text-[5px] rounded-[10px] flex justify-center items-center" v-for="item in Liste" :key="item">
           {{item}}
        </div>
    </div>
</template>



<style scoped>
.me1{
    border: 1px solid black;
    width: 300px;
    min-height: 300px;
    display: grid;
    grid-template-columns: repeat(3,50px);
    justify-content: center;
    gap: 10px;
    grid-template-rows: 100px;
}
</style>