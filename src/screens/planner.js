/**
 * Trip Planner Screen Component
 * Screen 2: Form to input trip details (travelers, destination, dates, budget)
 */

export function renderPlannerScreen(tripData) {
    const { travelers, from, to, fromDate, toDate, budget } = tripData

    return `
    <div class="screen planner-screen" id="planner-screen">
      <span class="screen-label">Plan Your Trip</span>
      
      <form id="plan-form">
        <!-- Number of Travelers -->
        <div class="form-group">
          <label class="form-label">Number of travellers</label>
          <div class="counter-control">
            <button type="button" class="counter-btn" id="btn-decrease" aria-label="Decrease travelers">−</button>
            <span class="counter-value" id="counter-value">${travelers}</span>
            <button type="button" class="counter-btn" id="btn-increase" aria-label="Increase travelers">+</button>
          </div>
        </div>
        
        <!-- Flying From -->
        <div class="form-group">
          <label class="form-label" for="input-from">Flying from</label>
          <input 
            type="text" 
            class="input-field" 
            id="input-from" 
            value="${from}"
            placeholder="Enter departure city"
            required
          >
        </div>
        
        <!-- Flying To -->
        <div class="form-group">
          <label class="form-label" for="input-to">Flying to</label>
          <input 
            type="text" 
            class="input-field" 
            id="input-to" 
            value="${to}"
            placeholder="Enter destination city"
            required
          >
        </div>
        
        <!-- From Date -->
        <div class="form-group">
          <label class="form-label" for="input-from-date">From Date</label>
          <input 
            type="date" 
            class="input-field" 
            id="input-from-date" 
            value="${fromDate}"
            required
          >
        </div>
        
        <!-- To Date -->
        <div class="form-group">
          <label class="form-label" for="input-to-date">To Date</label>
          <input 
            type="date" 
            class="input-field" 
            id="input-to-date" 
            value="${toDate}"
            required
          >
        </div>
        
        <!-- Budget -->
        <div class="form-group">
          <label class="form-label" for="input-budget">Budget</label>
          <input 
            type="text" 
            class="input-field" 
            id="input-budget" 
            value="${budget}"
            placeholder="$ 0"
          >
        </div>
        
        <!-- Submit Button -->
        <button type="submit" class="btn-submit" id="btn-plan">Plan my Trip!</button>
      </form>
    </div>
  `
}
