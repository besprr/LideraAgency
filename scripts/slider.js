export function initSlider() {
	const slider = document.querySelector('.solve__slider')
	if (!slider) return 

	const track = slider.querySelector('.solve__slider-track')
	const slides = slider.querySelectorAll('.solve__slide')
	const dots = slider.querySelectorAll('.solve__slider-dot')
	const prevBtn = slider.querySelector('.solve__slider-prev')
	const nextBtn = slider.querySelector('.solve__slider-next')

	let currentSlide = 0
	const slideCount = slides.length

	function updateSlider() {
		track.style.transform = `translateX(-${currentSlide * 100}%)`

		dots.forEach((dot, i) => {
			dot.classList.toggle('active', i === currentSlide)
		})

		slides.forEach((slide, i) => {
			slide.classList.toggle('active', i === currentSlide)
		})
	}

	function goToSlide(index) {
		currentSlide = (index + slideCount) % slideCount
		updateSlider()
	}

	prevBtn?.addEventListener('click', () => goToSlide(currentSlide - 1))
	nextBtn?.addEventListener('click', () => goToSlide(currentSlide + 1))

	dots.forEach((dot, index) => {
		dot.addEventListener('click', () => goToSlide(index))
	})

	updateSlider()
}
