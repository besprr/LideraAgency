export function initVideoModal() {
	const video = document.getElementById('video')
	const dialog = document.getElementById('subscribeOverlay')
	const overlay = document.querySelector('.modal-overlay')

	if (!video || !dialog) return

	function bindTimeUpdate() {
		function handleTimeUpdate() {
			if (video.dataset.modalShown === '1') return

			const duration = video.duration
			if (!Number.isFinite(duration) || duration <= 0) return

			if (video.currentTime >= duration / 2) {
				video.dataset.modalShown = '1'
				video.pause()
				if (!dialog.open) dialog.showModal()

				if (overlay) {
					overlay.style.opacity = '1'
					overlay.style.visibility = 'visible'
				}

				video.removeEventListener('timeupdate', handleTimeUpdate)
			}
		}

		video.addEventListener('timeupdate', handleTimeUpdate, { passive: true })
	}

	bindTimeUpdate()

	video.addEventListener('ended', () => {
		video.dataset.modalShown = '0'
		bindTimeUpdate()
	})

	dialog.addEventListener('close', () => {
		if (overlay) {
			overlay.style.opacity = '0'
			overlay.style.visibility = 'hidden'
		}
	})
}
