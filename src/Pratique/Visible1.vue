<script setup>
import { onUpdated, ref } from 'vue'
import { useIntersectionObserver } from '@vueuse/core'

const target = ref(null)
const isVisible = ref(false)

useIntersectionObserver(target, ([entry]) => {
  isVisible.value = entry.isIntersecting
},

{
  threshold: 0.5 // 50% visible
})

onUpdated(()=>{
    console.log(isVisible.value)
})
</script>


<template>
    <div ref="target" class="border-black border w-full h-[800px]">
        <p v-if="isVisible">Visible dans le viewport !</p>
    </div>


</template>