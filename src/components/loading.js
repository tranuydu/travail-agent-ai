/**
 * Loading Modal Component
 * Shows a waiting popup during API calls
 */

export function renderLoadingModal(message = 'Planning your perfect trip...') {
    return `
    <div class="loading-overlay" id="loading-overlay">
      <div class="loading-modal">
        <div class="loading-spinner">
          <div class="spinner-ring"></div>
          <div class="spinner-ring"></div>
          <div class="spinner-ring"></div>
          <div class="spinner-plane">✈️</div>
        </div>
        <h2 class="loading-title">Please Wait</h2>
        <p class="loading-message" id="loading-message">${message}</p>
        <div class="loading-dots">
          <span class="dot"></span>
          <span class="dot"></span>
          <span class="dot"></span>
        </div>
      </div>
    </div>
  `
}

/**
 * Show the loading modal
 */
export function showLoadingModal(message = 'Planning your perfect trip...') {
    // Remove existing modal if any
    hideLoadingModal()

    // Add modal to body
    document.body.insertAdjacentHTML('beforeend', renderLoadingModal(message))

    // Trigger animation
    requestAnimationFrame(() => {
        const overlay = document.getElementById('loading-overlay')
        if (overlay) {
            overlay.classList.add('active')
        }
    })
}

/**
 * Hide the loading modal
 */
export function hideLoadingModal() {
    const overlay = document.getElementById('loading-overlay')
    if (overlay) {
        overlay.classList.remove('active')
        setTimeout(() => {
            overlay.remove()
        }, 300)
    }
}

/**
 * Update the loading message
 */
export function updateLoadingMessage(message) {
    const messageEl = document.getElementById('loading-message')
    if (messageEl) {
        messageEl.textContent = message
    }
}
