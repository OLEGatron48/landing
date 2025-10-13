export default {
     mounted(el, binding) {
        const screens = binding.value?.screens ?? 1
        const isMany = binding.value?.many ?? false

        let baseOffset = isMany ? [] : el.offsetHeight

        let wordsData = false

        if (!isMany) {
            const data = el.textContent
            wordsData = data.split(' ')

            el.style.display = 'block'
            el.style.whiteSpace = 'normal'
            el.style.overflowWrap = 'break-word'

            el.innerHTML = ''
        }

        let words = false;

        if (isMany)
            wordsData = Array.from(el.querySelectorAll('[inner-elem]'))


        words = wordsData.map((word) => {
            let wordDiv = word

            if (!isMany) {
                wordDiv = document.createElement('span')
                wordDiv.style.display = 'inlineve-block'
                wordDiv.textContent = word
            }

            if (isMany)
                baseOffset.push(word.offsetHeight)

            wordDiv.style.transform = `translateY(${baseOffset}px)`
            wordDiv.style.transition = 'transform 0.6s ease-out'

            if (!isMany) {
                el.appendChild(wordDiv)

                el.appendChild(document.createTextNode(' '))
            }

            return wordDiv
        })

        window.addEventListener('scroll', () => {
            const rect = el.getBoundingClientRect()

            let progress = (1 - (rect.top / window.innerHeight)) + 0.4;

            if (isMany) {
                progress = (rect.top * -1 / window.innerHeight) / (screens === 1 ? 1 : screens - 1) + (screens === 1 ? 0.8 : 0);
            }


            progress = Math.min(Math.max(progress, 0), 1)

            words.forEach((word, i) => {
                const threshold = i / words.length

                const offset = isMany ? baseOffset[i] : baseOffset

                if (progress > threshold) {
                    word.style.transform = `translateY(0px)`
                } else {
                    word.style.transform = `translateY(${offset}px)`
                }
            })
        })
    }
}
