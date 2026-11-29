<script setup>

import { onUpdated, ref } from 'vue'
import Comp1 from './Visible1.vue'
const Liste=ref([1,2,3,4,5,6,7,8,9])
const valeur1=ref("")
const ref2=ref()

const Ajouter=(e)=>{
    if(e.target!=ref2.value) return 
    Liste.value.push(Liste.value[Liste.value.length-1]+1)
}

const Afficher=(valeur)=>{
    if(valeur1.value.length==5) return 
    valeur1.value+=valeur
}

onUpdated(()=>{
    console.log("heyhey")
})

const Affecter=()=>{
    const nombre=Math.floor(Math.random()*9+1)
    return nombre
}

const chercher=()=>{
    const taille=document.getElementsByClassName("ele").length;
    const element=document.getElementsByClassName("ele");
    const nombre=Affecter()


    for(let i=0;i<taille;i++){
        if(element[i].textContent==nombre){
           return element[i].style.background="red"
        }
    }
}

function Classes(){
    class User{
        constructor(username,password){
            this.password=password;
            this.username=username;
        }
    }

    const Aux=[]
    for(let i=0;i<10;i++){
        Aux.push(new User(`User:${i+1}`,`2001HAJHOUJ`))
    }

    console.log(Aux)
}

</script>


<template>
   {{valeur1}}
   <div ref="ref2" @click="Classes" class="class1">
      <div v-for="element in Liste" :key="element" @click="()=>{Afficher(element)}"  class="bg-green-500 ele text-white rounded-[10px] flex justify-center items-center">
         {{element}}
      </div>
   </div>
</template>


<style scoped>
.class1{
    width: 400px;
    min-height: 400px;
    border: 1px solid black;
    display: grid;
    justify-content: center;
    gap: 10px;
    grid-template-columns: repeat(3,100px);
    padding: 10px;
    grid-template-rows:100px 120px;
    
}
</style>