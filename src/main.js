import { createApp } from 'vue'
import App from './App.vue'
import { createRouter, createWebHistory } from 'vue-router'

import './main.css'

import interest from "@/directives/interest.js"
import scrollSide from '@/directives/scrollSide.js'
import scrollFade from '@/directives/scrollFade.js'
import scroller from "@/directives/scroller.js";
import showElem from "@/directives/showElem.js";
import showScale from "@/directives/showScale.js";
import slideTo from "@/directives/slideTo.js";
import backgrounbIllumation from "@/directives/backgrounbIllumation.js";

import Home from "@/views/Home.vue";
import User from "@/views/User.vue";
import Auth from "@/views/Auth.vue";



const routes = [
    { path: '/', component: Home, },
    { path: '/auth', component: Auth },
    { path: '/profile', component: User }
]

const router = createRouter({
    history: createWebHistory(),
    routes,
})


const app = createApp(App)

app.directive('interest', interest)
app.directive('scroll-side', scrollSide)
app.directive('scroll-fade', scrollFade)
app.directive('scroller', scroller)
app.directive('show-elem', showElem)
app.directive('show-scale', showScale)
app.directive('slide-to', slideTo)
app.directive('background-illumination', backgrounbIllumation)

app.use(router)

app.mount('#app')
