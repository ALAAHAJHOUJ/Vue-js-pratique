<script setup>
import { onMounted, onUpdated } from "vue"

const props=defineProps(["value1"])

onMounted(()=>{
    console.log(new Date()-props.value1)
})

</script>



<template>
    <div class="border-black border w-[300px] h-[300px] flex justify-center items-center mt-3">
        hey
    </div>
</template>