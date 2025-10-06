export default {
    mounted(el) {
        const data = el.querySelectorAll('[data-slide]')
        let canScroll = false
        let currentIdElem = 0
        let lastIdElem = 0

        data.forEach(item => item.classList.add('box'))

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    canScroll = entry.isIntersecting
                })
            }, { threshold: 0.8 }
        )

        window.addEventListener('wheel', (event) => {
            if (canScroll) {
                lastIdElem = currentIdElem

                if (event.deltaY > 0 && currentIdElem+1 < data.length)
                    currentIdElem += 1
                if (event.deltaY < 0 && currentIdElem-1 >= 0)
                    currentIdElem -= 1

                data[lastIdElem].classList.remove('visible')
                data[currentIdElem].classList.add('visible')
            }

            console.log(canScroll)
        })

        observer.observe(el)
}}