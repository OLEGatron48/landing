export default {
    mounted(el) {
        el.style.transition = 'background-color 0.5s ease-in-out, opacity 0.3s ease-in-out'

        document.addEventListener('scroll', () => {
            const rect = el.getBoundingClientRect()

            const progress = ((1 - (rect.top / window.innerHeight)) - 1)

            if (progress > 0.2)
                el.style.backgroundColor = `hsl(0, 0%, 3%)`
            else
                el.style.backgroundColor = 'black'
        })
    }
}