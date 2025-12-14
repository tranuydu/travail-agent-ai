import './style.css'
import { renderWelcomeScreen } from './screens/welcome.js'
import { renderPlannerScreen } from './screens/planner.js'
import { renderResultsScreen } from './screens/results.js'
import { showLoadingModal, hideLoadingModal, updateLoadingMessage } from './components/loading.js'

// App State
const appState = {
  currentScreen: 'welcome', // 'welcome', 'planner', or 'results'
  tripData: {
    travelers: 1,
    from: '',
    to: '',
    fromDate: '',
    toDate: '',
    budget: ''
  },
  // Results data - will be filled by API
  resultsData: {
    weather: '',
    flights: '',
    hotel: ''
  }
}

// Initialize the app
function init() {
  renderCurrentScreen()
}

// Render the current screen based on state
function renderCurrentScreen() {
  const app = document.getElementById('app')

  switch (appState.currentScreen) {
    case 'welcome':
      app.innerHTML = `
        <div class="screens-container">
          ${renderWelcomeScreen()}
        </div>
      `
      attachWelcomeListeners()
      break

    case 'planner':
      app.innerHTML = `
        <div class="screens-container">
          ${renderPlannerScreen(appState.tripData)}
        </div>
      `
      attachPlannerListeners()
      break

    case 'results':
      app.innerHTML = `
        <div class="screens-container">
          ${renderResultsScreen(appState.tripData, appState.resultsData)}
        </div>
      `
      attachResultsListeners()
      break
  }
}

// Navigate to a specific screen
function navigateTo(screen) {
  appState.currentScreen = screen
  renderCurrentScreen()
}

// Welcome Screen Listeners
function attachWelcomeListeners() {
  const beginBtn = document.getElementById('btn-begin')
  if (beginBtn) {
    beginBtn.addEventListener('click', () => {
      navigateTo('planner')
    })
  }
}

// Planner Screen Listeners
function attachPlannerListeners() {
  // Counter controls
  const decreaseBtn = document.getElementById('btn-decrease')
  const increaseBtn = document.getElementById('btn-increase')
  const counterValue = document.getElementById('counter-value')

  if (decreaseBtn && increaseBtn && counterValue) {
    decreaseBtn.addEventListener('click', () => {
      if (appState.tripData.travelers > 1) {
        appState.tripData.travelers--
        counterValue.textContent = appState.tripData.travelers
      }
    })

    increaseBtn.addEventListener('click', () => {
      if (appState.tripData.travelers < 10) {
        appState.tripData.travelers++
        counterValue.textContent = appState.tripData.travelers
      }
    })
  }

  // Form submission
  const planForm = document.getElementById('plan-form')
  if (planForm) {
    planForm.addEventListener('submit', handlePlanTrip)
  }
}

// Results Screen Listeners
function attachResultsListeners() {
  // Back button
  const backBtn = document.getElementById('btn-back')
  if (backBtn) {
    backBtn.addEventListener('click', () => {
      navigateTo('planner')
    })
  }

  // Book buttons
  const bookButtons = document.querySelectorAll('.btn-book')
  bookButtons.forEach(btn => {
    btn.addEventListener('click', handleBookClick)
  })
}

// Handle form submission
async function handlePlanTrip(e) {
  if (e) e.preventDefault()

  // Get form values
  const fromInput = document.getElementById('input-from')
  const toInput = document.getElementById('input-to')
  const fromDate = document.getElementById('input-from-date')
  const toDate = document.getElementById('input-to-date')
  const budget = document.getElementById('input-budget')

  // Validate required fields
  if (!fromInput.value || !toInput.value || !fromDate.value || !toDate.value) {
    alert('Please fill in all required fields')
    return
  }

  // Update state
  appState.tripData.from = fromInput.value
  appState.tripData.to = toInput.value
  appState.tripData.fromDate = fromDate.value
  appState.tripData.toDate = toDate.value
  appState.tripData.budget = budget.value

  // Show loading modal
  showLoadingModal('Planning your perfect trip...')

  try {
    // Call OpenAI API to get trip recommendations
    const results = await fetchTripRecommendations(appState.tripData)

    // Update results in state
    appState.resultsData = results

    // Hide loading and navigate to results
    hideLoadingModal()
    navigateTo('results')

  } catch (error) {
    console.error('Error fetching trip recommendations:', error)
    hideLoadingModal()
    alert('Sorry, there was an error planning your trip. Please try again.')
  }
}

/**
 * Fetch trip recommendations from OpenAI API
 * Replace this with your actual API endpoint
 */
async function fetchTripRecommendations(tripData) {
  // Update loading message for different stages
  updateLoadingMessage('Checking weather forecasts...')

  // Simulate API delay for demo - REPLACE with actual API call
  await new Promise(resolve => setTimeout(resolve, 1500))

  updateLoadingMessage('Finding best flight options...')
  await new Promise(resolve => setTimeout(resolve, 1500))

  updateLoadingMessage('Searching for hotels...')
  await new Promise(resolve => setTimeout(resolve, 1500))

  // TODO: Replace this with your actual OpenAI API call
  // Example:
  // const response = await fetch('YOUR_OPENAI_API_ENDPOINT', {
  //   method: 'POST',
  //   headers: {
  //     'Content-Type': 'application/json',
  //     'Authorization': 'Bearer YOUR_API_KEY'
  //   },
  //   body: JSON.stringify({
  //     destination: tripData.to,
  //     origin: tripData.from,
  //     fromDate: tripData.fromDate,
  //     toDate: tripData.toDate,
  //     travelers: tripData.travelers,
  //     budget: tripData.budget
  //   })
  // })
  // const data = await response.json()
  // return {
  //   weather: data.weather,
  //   flights: data.flights,
  //   hotel: data.hotel
  // }

  // Demo data - replace with actual API response
  return {
    weather: `You can expect the weather to be quite mild. Low will be 19° and high will be 25°`,
    flights: `The best option for you is with Delta Airlines with a layover in Oslo`,
    hotel: `We recommend you stay at the Premiere Inn hotel in central ${tripData.to}`
  }
}

// Handle book button click
function handleBookClick(e) {
  const btn = e.target
  const originalText = btn.textContent
  btn.textContent = 'Booking...'
  btn.disabled = true

  setTimeout(() => {
    btn.textContent = 'Booked! ✓'
    btn.style.background = 'var(--color-primary-dark)'
    setTimeout(() => {
      btn.textContent = originalText
      btn.style.background = ''
      btn.disabled = false
    }, 2000)
  }, 1500)
}

// Start the app
document.addEventListener('DOMContentLoaded', init)

// Export for potential API integration
export { appState, navigateTo, renderCurrentScreen, fetchTripRecommendations }
