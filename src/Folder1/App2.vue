<script setup>
import { onMounted } from "vue"

const props=defineProps(["valeur1"])
const Afficher=()=>{
    console.log(props.valeur1)
}


</script>

<template>
 <div @click="Afficher" class="border-black border w-[200px] h-[200px]">

 </div>
</template>

<style scoped>

</style>