# 🌍 AI Travel Agent

A beautiful, modern travel planning application built with Vite and vanilla JavaScript. Plan your perfect trip with AI-powered recommendations for weather, flights, and hotels.

![AI Travel Agent](https://img.shields.io/badge/Vite-7.2.5-646CFF?style=flat&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=flat&logo=javascript&logoColor=black)
![CSS3](https://img.shields.io/badge/CSS3-Modern-1572B6?style=flat&logo=css3&logoColor=white)

## ✨ Features

- **🎨 Modern UI Design** - Clean, responsive interface with smooth animations
- **✈️ Interactive Planning** - Step-by-step trip planning flow
- **🔄 Loading States** - Beautiful loading popup with animated airplane spinner
- **📱 Mobile Responsive** - Works seamlessly on all device sizes
- **🎯 API Ready** - Pre-configured for OpenAI API integration
- **⚡ Fast Performance** - Built with Vite for lightning-fast development

## 🚀 Quick Start

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/tranuydu/travail-agent-ai.git
cd travail-agent-ai
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173/`

## 📁 Project Structure

```
ai-travel-agent/
├── src/
│   ├── components/
│   │   └── loading.js          # Loading modal component
│   ├── screens/
│   │   ├── welcome.js          # Welcome screen with mascot
│   │   ├── planner.js          # Trip planning form
│   │   └── results.js          # Trip results display
│   ├── main.js                 # Main app logic & state management
│   └── style.css               # Complete design system
├── index.html                  # Entry point
├── package.json
└── README.md
```

## 🎯 User Flow

1. **Welcome Screen** - Greet users with an animated cat mascot
2. **Planning Screen** - Collect trip details:
   - Number of travelers
   - Departure & destination cities
   - Travel dates
   - Budget
3. **Loading State** - Show animated popup while fetching recommendations
4. **Results Screen** - Display personalized recommendations:
   - Weather forecast
   - Flight options
   - Hotel suggestions

## 🔌 API Integration

The app is ready for OpenAI API integration. Update the `fetchTripRecommendations()` function in `src/main.js`:

```javascript
async function fetchTripRecommendations(tripData) {
  const response = await fetch('YOUR_OPENAI_API_ENDPOINT', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer YOUR_API_KEY'
    },
    body: JSON.stringify({
      destination: tripData.to,
      origin: tripData.from,
      fromDate: tripData.fromDate,
      toDate: tripData.toDate,
      travelers: tripData.travelers,
      budget: tripData.budget
    })
  })
  
  const data = await response.json()
  return {
    weather: data.weather,
    flights: data.flights,
    hotel: data.hotel
  }
}
```

## 🎨 Design System

The app uses a comprehensive CSS design system with:

- **Color Palette** - Teal/mint primary colors with neutral grays
- **Typography** - Outfit font family from Google Fonts
- **Spacing** - Consistent spacing scale (xs to 3xl)
- **Components** - Reusable button, input, and card styles
- **Animations** - Smooth transitions and micro-interactions

## 🛠️ Built With

- [Vite](https://vitejs.dev/) - Next generation frontend tooling
- [Rolldown](https://rolldown.rs/) - Experimental bundler for Vite
- Vanilla JavaScript (ES6+)
- CSS3 with custom properties
- [Google Fonts - Outfit](https://fonts.google.com/specimen/Outfit)

## 📦 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 🌟 Key Features Breakdown

### Loading Modal
- Animated airplane spinner with rotating rings
- Blurred background overlay
- Progressive loading messages
- Bouncing dots animation

### Form Validation
- Required field checking
- Date validation
- Budget input formatting

### State Management
- Centralized app state
- Screen navigation system
- Data persistence between screens

## 🤝 Contributing

Contributions are welcome! Feel free to:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**Tran Uy Du**

- GitHub: [@tranuydu](https://github.com/tranuydu)
- Repository: [travail-agent-ai](https://github.com/tranuydu/travail-agent-ai)

## 🙏 Acknowledgments

- Design inspiration from modern travel apps
- Cat mascot SVG illustration
- Vite team for the amazing build tool

---

Made with ❤️ and ☕
