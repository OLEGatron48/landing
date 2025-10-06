export default {
    mounted(el) {
        el.style.transform = 'scale(0)'
        el.style.transition = 'all 0.5s ease-out'

        window.addEventListener('scroll', () => {
            const rect = el.getBoundingClientRect()

            // прогресс: 0 (внизу экрана) → 1 (вверху экрана)
            let progress = 1 - rect.top / window.innerHeight

            // ограничиваем от 0 до 1
            progress = Math.min(Math.max(progress, 0), 1) * 2

            if (progress > 1)
                progress = 1

            el.style.transform = `scale(${progress})`
        })
    }
}