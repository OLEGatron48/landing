export default {
    mounted(el, binding) {
        el.style.position = 'relative'
        el.style.zIndex = binding.value ?? '2'
        el.style.transition = 'transform 0.3s ease-out'

        let maxTranslate = 0;

        window.addEventListener('scroll', () => {
            const rect = el.getBoundingClientRect()
            const vh = window.innerHeight

            const progress = (vh - rect.top) / vh
            let translateY =  (window.innerHeight - rect.top) / 4 * -1

            if (progress > 1) {
                translateY = maxTranslate
            } else {
                maxTranslate = translateY
            }

            el.style.transform = `translateY(${translateY}px)`
        })

    }
}