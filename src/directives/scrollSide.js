export default {
    mounted(el, binding) {
        const isMany = binding.value?.many ?? false

        el.style.scale = 1;
        el.style.transition = 'transform 0.6s ease-out'

        window.addEventListener('scroll', () => {
            const rect = el.getBoundingClientRect();

            if (rect.width > 1200) {
                let progress = rect.top / window.innerHeight

                if (isMany) {
                    progress = (rect.top * -1 / window.innerHeight) / 2;
                }

                let progress_scale = (progress / 100) * 7
                let progress_blur = (progress * 9) * (isMany ? 1 : -1)

                progress_scale = Math.max(1 - Math.abs(progress_scale), 0.98)

                el.style.transform = `scale(${progress_scale})`
                el.style.filter = `blur(${progress_blur}px)`
            }
        });
    }
}