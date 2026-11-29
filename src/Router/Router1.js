import { createRouter, createWebHistory } from 'vue-router'
import Home from '../Folder1/App1.vue'
import About from '../Folder1/App918.vue'
import Comp1 from '../Folder1/App120.vue'
import Comp2 from '../Folder1/Formulaire.vue'
import Comp4 from '../Folder1/Comp333.vue'


const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: Home },
    { path: '/about', component: About },
    {path:'/Tester',component:Comp1},
    {path:'/Tester1',component:Comp2},
    {path:'/Montre',component:Comp4}
  ]
})

export default router