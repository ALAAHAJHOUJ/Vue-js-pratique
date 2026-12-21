<script setup>
import { onMounted, onUnmounted, ref } from "vue"

const Liste=["A","B","C"]
const ref1=ref()

const callback1=(e)=>{
        console.log(e)
        if(e.key.toUpperCase()=="A"){
            ref1.value.innerText+="K"
        }else if(e.key.toUpperCase()=="B"){
            ref1.value.innerText+="L"
        }else {
            ref1.value.innerText+="M"
        }
    }


onMounted(()=>{
    window.addEventListener("keydown",callback1)
})
onUnmounted(()=>{
    window.removeEventListener("keydown",callback1)
})

</script>



<template>
    <div class="border-black border w-[300px] h-[300px] flex justify-center items-center gap-3 flex-wrap">

    </div>

    <div ref="ref1">

    </div>

</template>