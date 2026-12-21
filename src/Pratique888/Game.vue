<script setup>
import { onMounted, ref } from "vue";


const ref1=ref()
const ref11=ref()
const ref22=ref()
let Aux77;
let exe=true

const verticale={
    status:false,
    bas:true
}

const horizontale={
    status:true,
    droite:true
}


const Deplacer=(nbElements,X,Y)=>{
   

}



const Commencer=()=>{
   let positionX=0
   let positionY=0
   let finis=false
   const objet={
     foodX:360,
     foodY:360
   }
   const Aux11=[]



   Aux77=setInterval(() => {
      
      if(finis) return
      if(positionX<0||positionY<0||positionX>=400||positionY>=400) {
         finis=true
         ref11.value.innerHTML="<span style='color:white;position:absolute;top:50%;left:50%;transform:translate(-50%,-50%)'>GAME OVER</span>"
         return 
      }


      if(verticale.status){
            const SauvX=positionX;
            const SauvY=positionY;
            if(verticale.bas){
                positionY+=20
            }else{
                positionY-=20
            }
            ref1.value.style.top=`${positionY}px`
            if(positionX==objet.foodX && positionY==objet.foodY){
                


                objet.foodX=Math.floor(Math.random()*9+1)*20
                objet.foodY=Math.floor(Math.random()*9+1)*20


                const element11=document.createElement("div")
                

                Aux11.push({positionX:Aux11.length==0?SauvX:Aux11[Aux11.length-1]?.positionX,
                positionY:Aux11.length==0?SauvY:Aux11[Aux11.length-1]?.positionY,
                element:element11})
                
                element11.className="w-[20px] h-[20px] bg-red-500 absolute"
                element11.style.left=`${Aux11.length==0?SauvX:Aux11[Aux11.length-1]?.positionX}px`
                element11.style.top=`${Aux11.length==0?SauvY:Aux11[Aux11.length-1]?.positionY}px`

                ref11.value.appendChild(element11)
                
               
            }

            if(Aux11.length!=0){

                for(let i=Aux11.length-1;i>0;i--)
                {       
                        
                        Aux11[i].positionX=Aux11[i-1].positionX
                        Aux11[i].positionY=Aux11[i-1].positionY
                        Aux11[i].element.style.left=`${Aux11[i].positionX}px`
                        Aux11[i].element.style.top=`${Aux11[i].positionY}px`
                        
                }

                Aux11[0].positionX=SauvX
                Aux11[0].positionY=SauvY
                Aux11[0].element.style.left=`${Aux11[0].positionX}px`
                Aux11[0].element.style.top=`${Aux11[0].positionY}px`



            }

            ref22.value.style.left=`${objet.foodX}px`
            ref22.value.style.top=`${objet.foodY}px`


      }else {
            const SauvX=positionX;
            const SauvY=positionY;
            if(horizontale.droite){
                positionX+=20
            }else{
                positionX-=20
            }
            ref1.value.style.left=`${positionX}px`
            if(positionX==objet.foodX && positionY==objet.foodY){
                
                objet.foodX=Math.floor(Math.random()*9+1)*20
                objet.foodY=Math.floor(Math.random()*9+1)*20
                const element11=document.createElement("div")
                element11.className="w-[20px] h-[20px] bg-red-500 absolute"


                
                Aux11.push({positionX:Aux11.length==0?SauvX:Aux11[Aux11.lenght-1]?.positionX,
                positionY:Aux11.length==0?SauvY:Aux11[Aux11.lenght-1]?.positionY,
                element:element11})
                
                element11.style.left=`${Aux11.length==0?SauvX:Aux11[Aux11.lenght-1]?.positionX}px`
                element11.style.top=`${Aux11.length==0?SauvY:Aux11[Aux11.lenght-1]?.positionY}px`
                ref11.value.appendChild(element11)
                
            } 


            if(Aux11.length!=0){

                for(let i=Aux11.length-1;i>0;i--){ 
                    
                    
                    Aux11[i].positionX=Aux11[i-1].positionX
                    Aux11[i].positionY=Aux11[i-1].positionY
                    Aux11[i].element.style.left=`${Aux11[i].positionX}px`
                    Aux11[i].element.style.top=`${Aux11[i].positionY}px`

                    
                }

                Aux11[0].positionX=SauvX
                Aux11[0].positionY=SauvY
                Aux11[0].element.style.left=`${Aux11[0].positionX}px`
                Aux11[0].element.style.top=`${Aux11[0].positionY}px`

            }


            
            
            ref22.value.style.left=`${objet.foodX}px`
            ref22.value.style.top=`${objet.foodY}px`
        }
     
       exe=true
   }, 100);
}

onMounted(()=>{
    

    window.addEventListener("keydown",(e)=>{
        if(exe==false) return 
        exe=false
        if(e.key=="ArrowUp"){
            if(verticale.status==true) return 
            horizontale.status=false;
            verticale.status=true;
            verticale.bas=false

        }else if(e.key=="ArrowDown"){
            if(verticale.status==true) return 
            horizontale.status=false;
            verticale.status=true;
            verticale.bas=true

        }else if(e.key=="ArrowRight"){
            if(horizontale.status==true) return 
            horizontale.status=true;
            verticale.status=false;
            horizontale.droite=true

        }else if(e.key=="ArrowLeft"){
            if(horizontale.status==true) return 
            horizontale.status=true;
            verticale.status=false
            horizontale.droite=false
        }
    })

    window.addEventListener("keydown",(e)=>{
            if(e.key==" ")
            e.preventDefault()

    })
})

const Arreter=()=>{
  clearInterval(Aux77)
}

</script>


<template>
    <button @click="Arreter"  class="bg-red-500 hover:bg-red-200 cursor-pointer text-white rounded-[10px] p-4 mb-3">Arreter</button>
    <button  @click="Commencer" class="bg-blue-500 rounded-[10px] text-white p-4 mb-3 hover:bg-blue-200 cursor-pointer">Start</button>
    <div class="bg-black w-[400px] overflow-hidden h-[400px] relative z-10" ref="ref11">
        <div ref="ref1" class="w-[20px] h-[20px] bg-red-500 absolute">

        </div>


        <div ref="ref22" class="w-[20px] h-[20px] bg-green-400 absolute -z-10 top-[360px] left-[360px]">

        </div>
    </div>
        
</template>