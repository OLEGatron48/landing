import { createApp } from 'vue'
import App from './App.vue'
import './main.css'
import interest from "@/directives/interest.js"
import scrollSide from '@/directives/scrollSide.js'
import scrollFade from '@/directives/scrollFade.js'
import scroller from "@/directives/scroller.js";
import showElem from "@/directives/showElem.js";
import showScale from "@/directives/showScale.js";
import slideTo from "@/directives/slideTo.js";
import backgrounbIllumation from "@/directives/backgrounbIllumation.js";


const app = createApp(App)

app.directive('interest', interest)
app.directive('scroll-side', scrollSide)
app.directive('scroll-fade', scrollFade)
app.directive('scroller', scroller)
app.directive('show-elem', showElem)
app.directive('show-scale', showScale)
app.directive('slide-to', slideTo)
app.directive('background-illumination', backgrounbIllumation)

app.mount('#app')
