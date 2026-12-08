import { createRouter, createWebHistory } from 'vue-router'
import Inscr from '../Pratique/Comp888.vue'
import Welcome from '../Pratique/Welcome.vue'
import NotFound from '../Pratique/NotFound.vue'
import Liste from '../Pratique/ListeRectte.vue'
import Login from '../Pratique/Login.vue'
import Tester from '../Pratique/Tester11.vue'
import Tester5 from '../Pratique/Routa5.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/inscription', component:Inscr},
    { path:'/',component:Welcome},
    { path: '/:pathMatch(.*)*',component:NotFound},
    { path:'/ListeRecttes',component:Liste},
    { path:'/Login',component:Login},
    { path:'/tester',component:Tester},
    { path:'/tester77',component:Tester5}
  ]
})

export default router