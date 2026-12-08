<script setup>
import { onMounted, onUnmounted, ref } from "vue"

const text1=ref("")
const ref1=ref()
const Afficher11=ref(false)


const Afficher=(text)=>{
   const pile=[]
   for(let i=0;i<text.length;i++){
        if(text[i]=="("){
            pile.push(1)
        }else if(text[i]==")"){
            if(pile.length){
                pile.pop()
            }else {
                return text1.value="non valide"
            }
        }
   }

   return pile.length?text1.value="non valide":text1.value="valide"
}

const traiter=()=>{
    Afficher(ref1.value.value)
}

const comportement=(e)=>{
        if(e.key=="Enter"){
            if(Afficher11.value)
              Afficher(ref1.value.value)
        }
}


onMounted(()=>{
    window.addEventListener('keydown',comportement)  
})

onUnmounted(()=>{
    console.log("bye")
    window.removeEventListener('keydown',comportement)
})

</script>




<template>

  <div class="border-black border w-[300px] h-[300px] flex flex-wrap justify-center items-center">
     <input @blur="()=>{Afficher11=false}" @focus="()=>{Afficher11=true}" ref="ref1" type="text" class="border-black border w-[85%] h-[50px] rounded-[10px] box-border pl-3" placeholder="Enter a value">
     <div class="w-full flex flex-col justify-center items-center gap-3">
       <button @click="traiter" class="bg-blue-500 hover:bg-blue-200 rounded-[10px] p-6 text-white">Tester</button>
       {{text1}}
     </div>

  </div>
</template>


