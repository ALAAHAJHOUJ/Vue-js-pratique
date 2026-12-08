<script setup>

const Tester=async()=>{

  try {
        const resultat1=await fetch("http://localhost:8080/tester1112/",{
            method:"POST",
            body:JSON.stringify({valeur:"14"}),
            headers:{
                        "Content-Type": "application/json",
                        "Authorization": "Bearer " + "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJIQUpIT1VKIiwicm9sZSI6IlVzZXIiLCJpYXQiOjE3OTYzMTg1OTAsImV4cCI6MTc5NjM1NDU5MH0.FkDdTgjddh9CI0oqUBPxibUdQ4JwPvr_URNMqE1Ypfs"
            }
        })

      
        const contentType = resultat1.headers.get("Content-Type");

        if (contentType?.includes("application/json")) {
            const data = await resultat1.json();
            console.log(data)
        } else {
            const data = await resultat1.text();
            console.log(data)
        }
  } catch (error) {
        console.log(error)
  }
}


</script>


<template>
     <div @click="Tester" class="border-black border w-[300px] h-[300px]">

     </div>
</template>