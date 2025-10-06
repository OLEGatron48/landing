export default {
    mounted(el) {
        el.style.hidden = true

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    el.style.hidden = !entry.isIntersecting
                })
        }, { threshold: 0.001 })

        observer.observe(el);
    }
}