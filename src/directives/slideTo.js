export default {
    mounted(el, binding) {
        const squareEl = el.previousElementSibling

        squareEl.style.position = 'relative'

        const stripe = document.createElement('div');

        stripe.style.position = 'absolute'
        stripe.style.zIndex = '10'
        stripe.style.inset = '0'
        stripe.style.width = '100%'
        stripe.style.height = '100%'
        stripe.style.backgroundColor = 'black'
        stripe.style.transition = 'clip-path 0.6s ease-out'
        stripe.hidden = true

        window.addEventListener('scroll', () => {
            stripe.hidden = false

            const rect = el.getBoundingClientRect();
            const vh = window.innerHeight;

            let progress = 100 * Math.min(Math.max((vh - rect.top) / vh - 0.13, 0), 1);

            let offsetLeft = 100 - progress * 1.8; // от 0% до 20%
            let offsetRight = Math.min(100 - progress + 5, 100)
            const oldOffset = offsetLeft

            if (binding.value === 'l') {
                offsetLeft = offsetRight
                offsetRight = oldOffset
            }

            stripe.style.clipPath = `polygon(
                  0 ${ offsetLeft }%,       /* левый верх смещён вниз */
                  100% ${ offsetRight }%,     /* правый верх */
                  100% 100%,   /* правый низ */
                  0 100%       /* левый низ */
              )`;

        });

        squareEl.appendChild(stripe)
    }
}