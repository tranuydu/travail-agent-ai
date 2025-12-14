/**
 * Trip Results Screen Component
 * Screen 3: Display trip summary with weather, flights, and hotel recommendations
 * Text fields will be filled by API later
 */

export function renderResultsScreen(tripData, resultsData) {
    const { from, to, fromDate, toDate } = tripData
    const { weather, flights, hotel } = resultsData

    // Format dates for display
    const formatDisplayDate = (dateStr) => {
        if (!dateStr) return ''
        const date = new Date(dateStr)
        const day = date.getDate()
        const suffix = ['th', 'st', 'nd', 'rd'][day % 10 > 3 ? 0 : (day % 100 - day % 10 !== 10) ? day % 10 : 0]
        const month = date.toLocaleString('en-US', { month: 'short' })
        const year = date.getFullYear().toString().slice(-2)
        return `${day}${suffix} ${month} ${year}`
    }

    const formattedFromDate = formatDisplayDate(fromDate)
    const formattedToDate = formatDisplayDate(toDate)

    // Default placeholder text if no API data
    const weatherText = weather || 'Loading weather information...'
    const flightsText = flights || 'Loading flight options...'
    const hotelText = hotel || 'Loading hotel recommendations...'

    return `
    <div class="screen results-screen" id="results-screen">
      <span class="screen-label">Your Trip Summary</span>
      
      <!-- Back Button -->
      <button class="btn-back" id="btn-back">
        <span class="back-arrow">←</span> Back
      </button>
      
      <!-- Title -->
      <h1 class="results-title">Your Trip</h1>
      
      <!-- Date Badges -->
      <div class="trip-dates">
        <div class="date-badge">
          <span class="arrow">→</span> ${formattedFromDate}
        </div>
        <div class="date-badge">
          ${formattedToDate} <span class="arrow">←</span>
        </div>
      </div>
      
      <!-- Route Badge -->
      <div class="route-badge">
        ${from} <span class="arrow">→</span> ${to}
      </div>
      
      <!-- Weather Section -->
      <div class="info-section">
        <h2 class="section-title">Weather</h2>
        <div class="info-card">
          <p class="info-text" id="weather-text">${weatherText}</p>
        </div>
      </div>
      
      <!-- Flights Section -->
      <div class="info-section">
        <h2 class="section-title">Flights</h2>
        <div class="info-card">
          <p class="info-text" id="flights-text">${flightsText}</p>
          <button class="btn-book" id="btn-book-flight">Book</button>
        </div>
      </div>
      
      <!-- Hotel Section -->
      <div class="info-section">
        <h2 class="section-title">Hotel</h2>
        <div class="info-card">
          <p class="info-text" id="hotel-text">${hotelText}</p>
          <button class="btn-book" id="btn-book-hotel">Book</button>
        </div>
      </div>
    </div>
  `
}

/**
 * Update results from API
 * Call this function when API returns data
 */
export function updateResultsFromAPI(resultsData) {
    const weatherEl = document.getElementById('weather-text')
    const flightsEl = document.getElementById('flights-text')
    const hotelEl = document.getElementById('hotel-text')

    if (weatherEl && resultsData.weather) {
        weatherEl.textContent = resultsData.weather
    }
    if (flightsEl && resultsData.flights) {
        flightsEl.textContent = resultsData.flights
    }
    if (hotelEl && resultsData.hotel) {
        hotelEl.textContent = resultsData.hotel
    }
}
