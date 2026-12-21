import { createRouter, createWebHistory } from 'vue-router'
import Inscr from '../Pratique/Comp888.vue'
import Welcome from '../Pratique/Welcome.vue'
import NotFound from '../Pratique/NotFound.vue'
import Liste from '../Pratique/ListeRectte.vue'
import Login from '../Pratique/Login.vue'
import Tester from '../Pratique/Tester11.vue'
import Tester5 from '../Pratique/Routa5.vue'
import Comp1 from '../Pratique888/Comp1.vue'
import Tester11 from '../Pratique/Tester.vue'
import Game from '../Pratique888/Game.vue'
import Tester666 from '../Pratique888/Tester11.vue'
import Clavier11 from '../Pratique888/Clavier.vue'
import Game999 from '../Pratique888/Game99.vue'
import Liste66 from '../Pratique888/Tester888.vue'


const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/inscription', component:Inscr},
    { path:'/',component:Welcome},
    { path: '/:pathMatch(.*)*',component:NotFound},
    { path:'/ListeRecttes',component:Liste},
    { path:'/Login',component:Login},
    { path:'/tester',component:Tester},
    { path:'/tester77',component:Tester5},
    { path:'/Comp1',component:Comp1},
    { path:'/Tester22',component:Tester11},
    { path:'/Game',component:Game},
    { path:'/Tester999',component:Tester666},
    { path:'/Clavier11',component:Clavier11},
    { path:'/Game1000',component:Game999},
    { path:'/ListeExemple7771',component:Liste66}
  ]
})

export default router