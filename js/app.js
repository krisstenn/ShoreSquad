/**
 * ShoreSquad - Beach Cleanup Community App
 * Interactive JavaScript for enhanced user experience
 */

// ===== APP CONFIGURATION =====
const APP_CONFIG = {
    // Singapore NEA Weather API configuration
    weather: {
        // NEA Real-time APIs from data.gov.sg
        apis: {
            current: 'https://api-open.data.gov.sg/v1/environment/air-temperature',
            forecast: 'https://api-open.data.gov.sg/v1/environment/2-hour-weather-forecast',
            rainfall: 'https://api-open.data.gov.sg/v1/environment/rainfall',
            humidity: 'https://api-open.data.gov.sg/v1/environment/relative-humidity',
            windSpeed: 'https://api-open.data.gov.sg/v1/environment/wind-speed',
            windDirection: 'https://api-open.data.gov.sg/v1/environment/wind-direction',
            uvIndex: 'https://api-open.data.gov.sg/v1/environment/uv-index'
        },
        // Singapore weather stations
        defaultStation: 'Sentosa',
        fallbackStations: ['Marina Barrage', 'East Coast Parkway', 'Changi']
    },
    
    // Map configuration (Updated for Singapore)
    map: {
        defaultCenter: [1.3521, 103.8198], // Singapore coordinates
        defaultZoom: 11,
        tileLayer: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    },
    
    // Animation settings
    animation: {
        scrollOffset: 100,
        countDuration: 2000
    }
};

// ===== UTILITY FUNCTIONS =====
class Utils {
    // Debounce function for performance optimization
    static debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
    
    // Check if element is in viewport
    static isInViewport(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }
    
    // Format numbers with commas
    static formatNumber(num) {
        return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    }
    
    // Get user's location
    static async getCurrentLocation() {
        return new Promise((resolve, reject) => {
            if (!navigator.geolocation) {
                reject(new Error('Geolocation is not supported by this browser.'));
                return;
            }
            
            navigator.geolocation.getCurrentPosition(
                position => {
                    resolve({
                        lat: position.coords.latitude,
                        lng: position.coords.longitude
                    });
                },
                error => {
                    reject(error);
                },
                {
                    enableHighAccuracy: true,
                    timeout: 5000,
                    maximumAge: 300000 // 5 minutes
                }
            );
        });
    }
}

// ===== NAVIGATION COMPONENT =====
class Navigation {
    constructor() {
        this.nav = document.querySelector('.nav');
        this.navToggle = document.querySelector('.nav__toggle');
        this.navMenu = document.querySelector('.nav__menu');
        this.navLinks = document.querySelectorAll('.nav__link');
        
        this.init();
    }
    
    init() {
        this.setupMobileMenu();
        this.setupSmoothScrolling();
        this.setupScrollHeader();
        this.setupKeyboardNavigation();
    }
    
    setupMobileMenu() {
        if (this.navToggle) {
            this.navToggle.addEventListener('click', () => {
                this.toggleMenu();
            });
        }
        
        // Close menu when clicking on links
        this.navLinks.forEach(link => {
            link.addEventListener('click', () => {
                this.closeMenu();
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!this.nav.contains(e.target)) {
                this.closeMenu();
            }
        });
    }
    
    toggleMenu() {
        const isOpen = this.navMenu.classList.contains('nav__menu--open');
        
        if (isOpen) {
            this.closeMenu();
        } else {
            this.openMenu();
        }
    }
    
    openMenu() {
        this.navMenu.classList.add('nav__menu--open');
        this.navToggle.setAttribute('aria-expanded', 'true');
        
        // Animate hamburger
        const hamburger = this.navToggle.querySelector('.nav__hamburger');
        if (hamburger) {
            hamburger.style.transform = 'rotate(45deg)';
            hamburger.style.background = 'transparent';
        }
        
        // Focus first menu item for accessibility
        const firstLink = this.navMenu.querySelector('.nav__link');
        if (firstLink) {
            firstLink.focus();
        }
    }
    
    closeMenu() {
        this.navMenu.classList.remove('nav__menu--open');
        this.navToggle.setAttribute('aria-expanded', 'false');
        
        // Reset hamburger
        const hamburger = this.navToggle.querySelector('.nav__hamburger');
        if (hamburger) {
            hamburger.style.transform = 'rotate(0deg)';
            hamburger.style.background = '';
        }
    }
    
    setupSmoothScrolling() {
        this.navLinks.forEach(link => {
            if (link.getAttribute('href').startsWith('#')) {
                link.addEventListener('click', (e) => {
                    e.preventDefault();
                    const targetId = link.getAttribute('href').substring(1);
                    const targetElement = document.getElementById(targetId);
                    
                    if (targetElement) {
                        const offsetTop = targetElement.offsetTop - 80; // Account for fixed header
                        window.scrollTo({
                            top: offsetTop,
                            behavior: 'smooth'
                        });
                    }
                });
            }
        });
    }
    
    setupScrollHeader() {
        let lastScrollY = window.scrollY;
        const header = document.querySelector('.header');
        
        window.addEventListener('scroll', Utils.debounce(() => {
            const currentScrollY = window.scrollY;
            
            // Add background on scroll
            if (currentScrollY > 50) {
                header.classList.add('header--scrolled');
            } else {
                header.classList.remove('header--scrolled');
            }
            
            // Hide/show header on scroll direction
            if (currentScrollY > lastScrollY && currentScrollY > 100) {
                header.style.transform = 'translateY(-100%)';
            } else {
                header.style.transform = 'translateY(0)';
            }
            
            lastScrollY = currentScrollY;
        }, 100));
    }
    
    setupKeyboardNavigation() {
        this.navMenu.addEventListener('keydown', (e) => {
            const links = Array.from(this.navLinks);
            const currentIndex = links.indexOf(document.activeElement);
            
            switch (e.key) {
                case 'ArrowDown':
                case 'ArrowRight':
                    e.preventDefault();
                    const nextIndex = (currentIndex + 1) % links.length;
                    links[nextIndex].focus();
                    break;
                    
                case 'ArrowUp':
                case 'ArrowLeft':
                    e.preventDefault();
                    const prevIndex = currentIndex === 0 ? links.length - 1 : currentIndex - 1;
                    links[prevIndex].focus();
                    break;
                    
                case 'Escape':
                    this.closeMenu();
                    this.navToggle.focus();
                    break;
            }
        });
    }
}

// ===== MAP COMPONENT =====
class InteractiveMap {
    constructor(containerId, options = {}) {
        this.containerId = containerId;
        this.options = { ...APP_CONFIG.map, ...options };
        this.map = null;
        this.markers = [];
        
        this.init();
    }
    
    async init() {
        try {
            await this.initializeMap();
            this.addSampleEvents();
        } catch (error) {
            console.error('Map initialization failed:', error);
            this.showMapError();
        }
    }
    
    async initializeMap() {
        const container = document.getElementById(this.containerId);
        if (!container) {
            throw new Error(`Container with id '${this.containerId}' not found`);
        }
        
        // Try to get user's location
        let center = this.options.defaultCenter;
        try {
            const userLocation = await Utils.getCurrentLocation();
            center = [userLocation.lat, userLocation.lng];
        } catch (error) {
            console.log('Using default location:', error.message);
        }
        
        // Initialize Leaflet map
        this.map = L.map(this.containerId).setView(center, this.options.defaultZoom);
        
        // Add tile layer
        L.tileLayer(this.options.tileLayer, {
            attribution: this.options.attribution,
            maxZoom: 18
        }).addTo(this.map);
        
        // Add user location marker if available
        if (center !== this.options.defaultCenter) {
            this.addUserLocationMarker(center);
        }
    }
    
    addUserLocationMarker(coordinates) {
        const userIcon = L.divIcon({
            html: '<div class="user-location-marker">📍</div>',
            className: 'user-location',
            iconSize: [30, 30],
            iconAnchor: [15, 15]
        });
        
        L.marker(coordinates, { icon: userIcon })
            .addTo(this.map)
            .bindPopup('Your Location')
            .openPopup();
    }
    
    addSampleEvents() {
        const sampleEvents = [
            {
                id: 1,
                title: 'Sentosa Beach Squad Cleanup',
                location: [1.2494, 103.8303],
                date: '2025-12-07',
                time: '8:00 AM',
                attendees: 32,
                weather: 'Partly cloudy, 28°C'
            },
            {
                id: 2,
                title: 'East Coast Park Coastal Care',
                location: [1.3008, 103.9065],
                date: '2025-12-08',
                time: '7:30 AM',
                attendees: 45,
                weather: 'Sunny, 30°C'
            },
            {
                id: 3,
                title: 'Changi Beach Community Cleanup',
                location: [1.3896, 103.9889],
                date: '2025-12-14',
                time: '8:30 AM',
                attendees: 28,
                weather: 'Cloudy, 27°C'
            },
            {
                id: 4,
                title: 'Marina Bay Waterfront Care',
                location: [1.2824, 103.8607],
                date: '2025-12-15',
                time: '9:00 AM',
                attendees: 38,
                weather: 'Partly cloudy, 29°C'
            }
        ];
        
        sampleEvents.forEach(event => this.addEventMarker(event));
    }
    
    addEventMarker(event) {
        const eventIcon = L.divIcon({
            html: `<div class="event-marker">🏖️</div>`,
            className: 'event-marker-container',
            iconSize: [30, 30],
            iconAnchor: [15, 15]
        });
        
        const popupContent = `
            <div class="map-popup">
                <h4>${event.title}</h4>
                <p><strong>📅</strong> ${event.date} at ${event.time}</p>
                <p><strong>👥</strong> ${event.attendees} attending</p>
                <p><strong>🌤️</strong> ${event.weather}</p>
                <button class="btn btn--primary btn--small" onclick="window.EventManager.joinEvent(${event.id})">
                    Join Event
                </button>
            </div>
        `;
        
        const marker = L.marker(event.location, { icon: eventIcon })
            .addTo(this.map)
            .bindPopup(popupContent);
        
        this.markers.push({ event, marker });
    }
    
    showMapError() {
        const container = document.getElementById(this.containerId);
        if (container) {
            container.innerHTML = `
                <div class="map-error">
                    <p>🗺️ Map temporarily unavailable</p>
                    <p>Please try again later</p>
                </div>
            `;
        }
    }
}

// ===== WEATHER COMPONENT =====
class WeatherWidget {
    constructor(containerId) {
        this.containerId = containerId;
        this.container = document.getElementById(containerId);
        this.weatherData = null;
        this.forecastData = [];
        
        this.init();
    }
    
    async init() {
        try {
            await this.loadAllWeatherData();
        } catch (error) {
            console.error('Weather loading failed:', error);
            this.showWeatherError();
        }
    }
    
    async loadAllWeatherData() {
        try {
            // Fetch multiple weather parameters from NEA APIs
            const [temperature, forecast, humidity, windSpeed, uvIndex, rainfall] = await Promise.allSettled([
                this.fetchNEAData(APP_CONFIG.weather.apis.current),
                this.fetchNEAData(APP_CONFIG.weather.apis.forecast),
                this.fetchNEAData(APP_CONFIG.weather.apis.humidity),
                this.fetchNEAData(APP_CONFIG.weather.apis.windSpeed),
                this.fetchNEAData(APP_CONFIG.weather.apis.uvIndex),
                this.fetchNEAData(APP_CONFIG.weather.apis.rainfall)
            ]);
            
            // Process the weather data
            this.weatherData = this.processWeatherData({
                temperature: temperature.status === 'fulfilled' ? temperature.value : null,
                forecast: forecast.status === 'fulfilled' ? forecast.value : null,
                humidity: humidity.status === 'fulfilled' ? humidity.value : null,
                windSpeed: windSpeed.status === 'fulfilled' ? windSpeed.value : null,
                uvIndex: uvIndex.status === 'fulfilled' ? uvIndex.value : null,
                rainfall: rainfall.status === 'fulfilled' ? rainfall.value : null
            });
            
            // Generate 7-day forecast
            this.generateSevenDayForecast();
            
            // Display the weather
            this.displayWeather();
            
        } catch (error) {
            console.error('Failed to load weather data:', error);
            this.showWeatherError();
        }
    }
    
    async fetchNEAData(url) {
        try {
            const response = await fetch(url, {
                method: 'GET',
                headers: {
                    'Accept': 'application/json',
                    'User-Agent': 'ShoreSquad/1.0'
                }
            });
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            return await response.json();
        } catch (error) {
            console.warn(`Failed to fetch from ${url}:`, error);
            throw error;
        }
    }
    
    processWeatherData(rawData) {
        // Find the best weather station (preferably coastal areas for beach cleanup)
        const preferredStations = ['Sentosa', 'Marina Barrage', 'East Coast Parkway', 'Changi'];
        
        let currentTemp = 28; // Default for Singapore
        let currentHumidity = 80;
        let currentWindSpeed = 10;
        let currentUVIndex = 6;
        let currentRainfall = 0;
        let location = 'Singapore';
        let forecast = 'Partly Cloudy';
        
        // Extract temperature data
        if (rawData.temperature?.items?.[0]?.readings) {
            const tempReadings = rawData.temperature.items[0].readings;
            const stationReading = tempReadings.find(reading => 
                preferredStations.includes(reading.station_id)
            ) || tempReadings[0];
            
            if (stationReading) {
                currentTemp = stationReading.value;
                location = stationReading.station_id;
            }
        }
        
        // Extract humidity data
        if (rawData.humidity?.items?.[0]?.readings) {
            const humidityReadings = rawData.humidity.items[0].readings;
            const stationReading = humidityReadings.find(reading => 
                preferredStations.includes(reading.station_id)
            ) || humidityReadings[0];
            
            if (stationReading) {
                currentHumidity = stationReading.value;
            }
        }
        
        // Extract wind speed data
        if (rawData.windSpeed?.items?.[0]?.readings) {
            const windReadings = rawData.windSpeed.items[0].readings;
            const stationReading = windReadings.find(reading => 
                preferredStations.includes(reading.station_id)
            ) || windReadings[0];
            
            if (stationReading) {
                currentWindSpeed = stationReading.value;
            }
        }
        
        // Extract UV index data
        if (rawData.uvIndex?.items?.[0]?.index) {
            const uvData = rawData.uvIndex.items[0].index;
            currentUVIndex = uvData[0]?.value || 6;
        }
        
        // Extract forecast data
        if (rawData.forecast?.items?.[0]?.forecasts) {
            const forecasts = rawData.forecast.items[0].forecasts;
            const nearestForecast = forecasts.find(f => 
                f.area === 'Sentosa' || f.area === 'Marina Barrage'
            ) || forecasts[0];
            
            if (nearestForecast) {
                forecast = nearestForecast.forecast;
            }
        }
        
        // Extract rainfall data
        if (rawData.rainfall?.items?.[0]?.readings) {
            const rainfallReadings = rawData.rainfall.items[0].readings;
            const stationReading = rainfallReadings.find(reading => 
                preferredStations.includes(reading.station_id)
            ) || rainfallReadings[0];
            
            if (stationReading) {
                currentRainfall = stationReading.value;
            }
        }
        
        return {
            location,
            temperature: Math.round(currentTemp),
            humidity: Math.round(currentHumidity),
            windSpeed: Math.round(currentWindSpeed * 3.6), // Convert m/s to km/h
            uvIndex: currentUVIndex,
            rainfall: currentRainfall,
            condition: this.normalizeCondition(forecast),
            beachCondition: this.getBeachCondition(currentTemp, currentRainfall, currentWindSpeed, forecast)
        };
    }
    
    normalizeCondition(forecast) {
        if (!forecast) return 'Partly Cloudy';
        
        const condition = forecast.toLowerCase();
        if (condition.includes('rain') || condition.includes('shower')) return 'Rainy';
        if (condition.includes('thunder') || condition.includes('storm')) return 'Stormy';
        if (condition.includes('cloud')) return 'Cloudy';
        if (condition.includes('clear') || condition.includes('fair')) return 'Clear';
        if (condition.includes('sunny')) return 'Sunny';
        
        return 'Partly Cloudy';
    }
    
    generateSevenDayForecast() {
        // Since NEA only provides 2-hour forecasts, we'll generate a realistic 7-day forecast
        // based on current conditions and Singapore's tropical climate patterns
        const today = new Date();
        const baseTemp = this.weatherData.temperature;
        const baseCondition = this.weatherData.condition;
        
        this.forecastData = [];
        
        for (let i = 0; i < 7; i++) {
            const date = new Date(today);
            date.setDate(today.getDate() + i);
            
            // Generate realistic variations for Singapore weather
            const tempVariation = (Math.random() - 0.5) * 4; // ±2°C variation
            const rainChance = Math.random();
            
            let dayCondition = baseCondition;
            let dayTemp = baseTemp + tempVariation;
            
            // Singapore has higher rain chances during certain patterns
            if (i === 0) {
                // Today - use current conditions
                dayCondition = baseCondition;
                dayTemp = baseTemp;
            } else if (rainChance < 0.3) {
                dayCondition = 'Rainy';
                dayTemp -= 2; // Cooler when rainy
            } else if (rainChance < 0.5) {
                dayCondition = 'Cloudy';
            } else if (rainChance < 0.7) {
                dayCondition = 'Partly Cloudy';
            } else {
                dayCondition = 'Sunny';
                dayTemp += 1; // Slightly warmer when sunny
            }
            
            this.forecastData.push({
                date,
                day: i === 0 ? 'Today' : date.toLocaleDateString('en-SG', { weekday: 'short' }),
                fullDate: date.toLocaleDateString('en-SG', { month: 'short', day: 'numeric' }),
                condition: dayCondition,
                temperature: Math.round(Math.max(24, Math.min(34, dayTemp))), // Keep within realistic range
                humidity: Math.round(75 + (Math.random() - 0.5) * 20), // 65-85% typical for Singapore
                windSpeed: Math.round(8 + (Math.random() - 0.5) * 8), // 4-12 km/h typical
                beachSuitability: this.getBeachSuitability(dayCondition, dayTemp)
            });
        }
    }
    
    getBeachCondition(temp, rainfall, windSpeed, forecast) {
        if (rainfall > 5) return '🌧️ Not ideal - Heavy rain expected';
        if (windSpeed > 25) return '💨 Windy conditions - Be cautious';
        if (temp > 32) return '🔥 Very hot - Stay hydrated!';
        if (forecast.toLowerCase().includes('thunder')) return '⛈️ Storms expected - Stay safe';
        
        return '🏖️ Perfect for beach cleanup!';
    }
    
    getBeachSuitability(condition, temp) {
        if (condition === 'Rainy' || condition === 'Stormy') return '❌ Not suitable';
        if (condition === 'Cloudy' && temp > 28) return '✅ Good';
        if (condition === 'Sunny' && temp < 33) return '✅ Excellent';
        if (condition === 'Partly Cloudy') return '✅ Great';
        if (temp > 33) return '⚠️ Too hot';
        
        return '✅ Good';
    }
    
    displayWeather() {
        if (!this.container || !this.weatherData) return;
        
        this.container.innerHTML = `
            <div class="weather__content">
                <div class="weather__current">
                    <div class="weather__main">
                        <div class="weather__location">
                            📍 ${this.weatherData.location}, Singapore
                        </div>
                        <div class="weather__temp">
                            ${this.weatherData.temperature}°C
                        </div>
                        <div class="weather__condition">
                            ${this.getWeatherEmoji(this.weatherData.condition)} ${this.weatherData.condition}
                        </div>
                    </div>
                    
                    <div class="weather__details">
                        <div class="weather__detail">
                            <span class="weather__label">Humidity:</span>
                            <span class="weather__value">${this.weatherData.humidity}%</span>
                        </div>
                        <div class="weather__detail">
                            <span class="weather__label">Wind:</span>
                            <span class="weather__value">${this.weatherData.windSpeed} km/h</span>
                        </div>
                        <div class="weather__detail">
                            <span class="weather__label">UV Index:</span>
                            <span class="weather__value">${this.weatherData.uvIndex}</span>
                        </div>
                    </div>
                    
                    <div class="weather__beach-condition">
                        ${this.weatherData.beachCondition}
                    </div>
                </div>
                
                <div class="weather__forecast">
                    <h4 class="weather__forecast-title">7-Day Beach Cleanup Forecast</h4>
                    <div class="weather__forecast-grid">
                        ${this.forecastData.map(day => this.createForecastCard(day)).join('')}
                    </div>
                </div>
            </div>
        `;
    }
    
    createForecastCard(dayData) {
        return `
            <div class="forecast-card">
                <div class="forecast-card__day">${dayData.day}</div>
                <div class="forecast-card__date">${dayData.fullDate}</div>
                <div class="forecast-card__icon">${this.getWeatherEmoji(dayData.condition)}</div>
                <div class="forecast-card__temp">${dayData.temperature}°C</div>
                <div class="forecast-card__condition">${dayData.condition}</div>
                <div class="forecast-card__suitability">${dayData.beachSuitability}</div>
            </div>
        `;
    }
    
    getWeatherEmoji(condition) {
        const emojiMap = {
            'sunny': '☀️',
            'clear': '☀️',
            'partly cloudy': '⛅',
            'cloudy': '☁️',
            'rainy': '🌧️',
            'stormy': '⛈️',
            'windy': '💨'
        };
        
        return emojiMap[condition.toLowerCase()] || '🌤️';
    }
    
    showWeatherError() {
        if (this.container) {
            this.container.innerHTML = `
                <div class="weather__error">
                    <div class="weather__error-content">
                        <h4>⛅ Weather Service Temporarily Unavailable</h4>
                        <p>We're having trouble connecting to Singapore's weather services. Please try again in a few moments.</p>
                        <button class="btn btn--secondary" onclick="window.WeatherWidget.init()">
                            🔄 Try Again
                        </button>
                    </div>
                    <div class="weather__error-fallback">
                        <h5>💡 Singapore Beach Cleanup Tips</h5>
                        <ul>
                            <li>🌤️ Best times: Early morning (7-9 AM) or late afternoon (5-7 PM)</li>
                            <li>☔ Avoid during monsoon season (Nov-Jan)</li>
                            <li>🧴 Always bring sunscreen and water</li>
                            <li>👕 Wear light, breathable clothing</li>
                        </ul>
                    </div>
                </div>
            `;
        }
    }
}

// ===== EVENT MANAGER =====
class EventManager {
    constructor() {
        this.events = [];
        this.filters = {
            active: 'all'
        };
        
        this.init();
    }
    
    init() {
        this.loadSampleEvents();
        this.setupEventFilters();
        this.renderEvents();
    }
    
    loadSampleEvents() {
        this.events = [
            {
                id: 1,
                title: 'Sentosa Beach Squad Cleanup',
                location: 'Sentosa Island, Singapore',
                date: '2025-12-07',
                time: '8:00 AM - 11:00 AM',
                attendees: 32,
                maxAttendees: 50,
                difficulty: 'Easy',
                supplies: 'All provided',
                description: 'Join us at Singapore\'s premier beach destination! Perfect for families and beginners. Cool morning cleanup before the heat.',
                tags: ['weekend', 'nearby']
            },
            {
                id: 2,
                title: 'East Coast Park Coastal Care',
                location: 'East Coast Park, Singapore',
                date: '2025-12-08',
                time: '7:30 AM - 10:30 AM',
                attendees: 45,
                maxAttendees: 75,
                difficulty: 'Medium',
                supplies: 'Gloves provided, bring water bottle',
                description: 'Singapore\'s longest stretch of sandy beach needs our help! Early start to beat the tropical heat.',
                tags: ['weekend', 'nearby']
            },
            {
                id: 3,
                title: 'Changi Beach Community Cleanup',
                location: 'Changi Village, Singapore',
                date: '2025-12-14',
                time: '8:30 AM - 12:00 PM',
                attendees: 28,
                maxAttendees: 40,
                difficulty: 'Easy',
                supplies: 'Equipment & refreshments provided',
                description: 'Historic beach with great community spirit. Enjoy local food at Changi Village after the cleanup!',
                tags: ['weekend']
            },
            {
                id: 4,
                title: 'Marina Bay Waterfront Care',
                location: 'Marina Bay, Singapore',
                date: '2025-12-15',
                time: '9:00 AM - 11:30 AM',
                attendees: 38,
                maxAttendees: 60,
                difficulty: 'Medium',
                supplies: 'Bring hat & sunscreen',
                description: 'Clean up around Singapore\'s iconic waterfront. Great views of the city skyline while making a difference!',
                tags: ['weekend', 'nearby']
            },
            {
                id: 5,
                title: 'Labrador Nature Reserve Coastal Walk',
                location: 'Labrador Park, Singapore',
                date: '2025-12-21',
                time: '7:00 AM - 10:00 AM',
                attendees: 22,
                maxAttendees: 35,
                difficulty: 'Hard',
                supplies: 'Full equipment provided',
                description: 'Challenging coastal cleanup in a beautiful nature setting. Rocky areas require careful navigation.',
                tags: ['weekend']
            }
        ];
    }
    
    setupEventFilters() {
        const filterButtons = document.querySelectorAll('.filter-btn');
        
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                // Update active filter
                filterButtons.forEach(b => b.classList.remove('filter-btn--active'));
                btn.classList.add('filter-btn--active');
                
                this.filters.active = btn.dataset.filter;
                this.renderEvents();
            });
        });
    }
    
    renderEvents() {
        const container = document.getElementById('events-grid');
        if (!container) return;
        
        const filteredEvents = this.filterEvents();
        
        if (filteredEvents.length === 0) {
            container.innerHTML = `
                <div class="events__empty">
                    <p>🏖️ No events found for this filter</p>
                    <button class="btn btn--primary" onclick="window.EventManager.resetFilters()">
                        Show All Events
                    </button>
                </div>
            `;
            return;
        }
        
        container.innerHTML = filteredEvents.map(event => this.createEventCard(event)).join('');
    }
    
    filterEvents() {
        switch (this.filters.active) {
            case 'today':
                const today = new Date().toISOString().split('T')[0];
                return this.events.filter(event => event.date === today);
                
            case 'weekend':
                return this.events.filter(event => event.tags.includes('weekend'));
                
            case 'nearby':
                return this.events.filter(event => event.tags.includes('nearby'));
                
            default:
                return this.events;
        }
    }
    
    createEventCard(event) {
        const attendancePercentage = (event.attendees / event.maxAttendees) * 100;
        
        return `
            <div class="event-card" data-event-id="${event.id}">
                <div class="event-card__header">
                    <h4 class="event-card__title">${event.title}</h4>
                    <div class="event-card__difficulty event-card__difficulty--${event.difficulty.toLowerCase()}">
                        ${event.difficulty}
                    </div>
                </div>
                
                <div class="event-card__details">
                    <div class="event-card__detail">
                        <span class="event-card__icon">📍</span>
                        <span>${event.location}</span>
                    </div>
                    <div class="event-card__detail">
                        <span class="event-card__icon">📅</span>
                        <span>${event.date}</span>
                    </div>
                    <div class="event-card__detail">
                        <span class="event-card__icon">⏰</span>
                        <span>${event.time}</span>
                    </div>
                    <div class="event-card__detail">
                        <span class="event-card__icon">🧤</span>
                        <span>${event.supplies}</span>
                    </div>
                </div>
                
                <p class="event-card__description">${event.description}</p>
                
                <div class="event-card__attendance">
                    <div class="attendance-bar">
                        <div class="attendance-bar__fill" style="width: ${attendancePercentage}%"></div>
                    </div>
                    <span class="attendance-text">${event.attendees}/${event.maxAttendees} squad members</span>
                </div>
                
                <div class="event-card__actions">
                    <button class="btn btn--primary" onclick="window.EventManager.joinEvent(${event.id})">
                        Join Squad 🌊
                    </button>
                    <button class="btn btn--secondary" onclick="window.EventManager.shareEvent(${event.id})">
                        Share 📤
                    </button>
                </div>
            </div>
        `;
    }
    
    joinEvent(eventId) {
        const event = this.events.find(e => e.id === eventId);
        if (!event) return;
        
        // Simulate joining event
        if (event.attendees < event.maxAttendees) {
            event.attendees++;
            this.renderEvents();
            
            // Show success message
            this.showNotification(`🎉 You've joined "${event.title}"! See you there!`, 'success');
        } else {
            this.showNotification(`😔 Sorry, "${event.title}" is full!`, 'error');
        }
    }
    
    shareEvent(eventId) {
        const event = this.events.find(e => e.id === eventId);
        if (!event) return;
        
        if (navigator.share) {
            navigator.share({
                title: event.title,
                text: `Join me at ${event.title} on ${event.date}!`,
                url: window.location.href
            }).catch(console.error);
        } else {
            // Fallback for browsers without native sharing
            const shareText = `Join me at ${event.title} on ${event.date}! ${window.location.href}`;
            navigator.clipboard.writeText(shareText).then(() => {
                this.showNotification('📋 Event link copied to clipboard!', 'success');
            });
        }
    }
    
    resetFilters() {
        document.querySelector('.filter-btn[data-filter="all"]').click();
    }
    
    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification--${type}`;
        notification.innerHTML = `
            <span>${message}</span>
            <button class="notification__close">&times;</button>
        `;
        
        // Add to page
        document.body.appendChild(notification);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            notification.remove();
        }, 5000);
        
        // Manual close
        notification.querySelector('.notification__close').addEventListener('click', () => {
            notification.remove();
        });
    }
}

// ===== STATS COUNTER =====
class StatsCounter {
    constructor() {
        this.stats = document.querySelectorAll('.stat__number');
        this.hasAnimated = false;
        
        this.init();
    }
    
    init() {
        if (!this.stats.length) return;
        
        // Setup intersection observer for scroll-triggered animation
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !this.hasAnimated) {
                    this.animateCounters();
                    this.hasAnimated = true;
                }
            });
        });
        
        this.stats.forEach(stat => observer.observe(stat));
    }
    
    animateCounters() {
        this.stats.forEach(stat => {
            const target = parseInt(stat.dataset.count);
            const duration = APP_CONFIG.animation.countDuration;
            const increment = target / (duration / 16); // 60fps
            let current = 0;
            
            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    stat.textContent = Utils.formatNumber(Math.floor(current));
                    requestAnimationFrame(updateCounter);
                } else {
                    stat.textContent = Utils.formatNumber(target);
                }
            };
            
            updateCounter();
        });
    }
}

// ===== FORM HANDLER =====
class FormHandler {
    constructor() {
        this.forms = document.querySelectorAll('form');
        this.init();
    }
    
    init() {
        this.forms.forEach(form => {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleFormSubmit(form);
            });
        });
    }
    
    handleFormSubmit(form) {
        const formData = new FormData(form);
        const email = formData.get('email');
        
        if (this.validateEmail(email)) {
            this.simulateFormSubmission(email);
        } else {
            this.showFormError('Please enter a valid email address');
        }
    }
    
    validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
    
    async simulateFormSubmission(email) {
        const submitBtn = document.querySelector('.cta__form button[type="submit"]');
        const originalText = submitBtn.textContent;
        
        // Show loading state
        submitBtn.textContent = 'Joining Squad... 🌊';
        submitBtn.disabled = true;
        
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Show success
        submitBtn.textContent = 'Welcome to the Squad! 🎉';
        
        // Reset after delay
        setTimeout(() => {
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            document.querySelector('#email').value = '';
        }, 3000);
    }
    
    showFormError(message) {
        // Create or update error message
        let errorDiv = document.querySelector('.form-error');
        if (!errorDiv) {
            errorDiv = document.createElement('div');
            errorDiv.className = 'form-error';
            document.querySelector('.cta__form').appendChild(errorDiv);
        }
        
        errorDiv.textContent = message;
        
        // Remove error after 5 seconds
        setTimeout(() => {
            errorDiv.remove();
        }, 5000);
    }
}

// ===== LOADING MANAGER =====
class LoadingManager {
    constructor() {
        this.overlay = document.getElementById('loading-overlay');
        this.isLoading = false;
    }
    
    show(message = 'Loading awesome content...') {
        if (this.overlay) {
            this.overlay.querySelector('p').textContent = message;
            this.overlay.setAttribute('aria-hidden', 'false');
            this.isLoading = true;
        }
    }
    
    hide() {
        if (this.overlay) {
            this.overlay.setAttribute('aria-hidden', 'true');
            this.isLoading = false;
        }
    }
}

// ===== APP INITIALIZATION =====
class ShoreSquadApp {
    constructor() {
        this.components = {};
        this.init();
    }
    
    async init() {
        try {
            // Initialize loading manager
            this.components.loadingManager = new LoadingManager();
            
            // Show initial loading
            this.components.loadingManager.show('Setting up ShoreSquad...');
            
            // Initialize all components
            await this.initializeComponents();
            
            // Setup global event listeners
            this.setupGlobalListeners();
            
            // Hide loading overlay
            setTimeout(() => {
                this.components.loadingManager.hide();
            }, 1500);
            
            console.log('🌊 ShoreSquad initialized successfully!');
            
        } catch (error) {
            console.error('Failed to initialize ShoreSquad:', error);
            this.components.loadingManager.hide();
        }
    }
    
    async initializeComponents() {
        // Navigation
        this.components.navigation = new Navigation();
        
        // Maps (with error handling)
        try {
            this.components.map = new InteractiveMap('hero-map');
        } catch (error) {
            console.log('Map initialization skipped:', error.message);
        }
        
        // Weather widget
        this.components.weather = new WeatherWidget('weather-widget');
        
        // Event manager
        this.components.eventManager = new EventManager();
        
        // Stats counter
        this.components.statsCounter = new StatsCounter();
        
        // Form handler
        this.components.formHandler = new FormHandler();
    }
    
    setupGlobalListeners() {
        // Find events button
        const findEventsBtn = document.getElementById('find-events-btn');
        if (findEventsBtn) {
            findEventsBtn.addEventListener('click', () => {
                document.getElementById('events').scrollIntoView({ behavior: 'smooth' });
            });
        }
        
        // Create event button
        const createEventBtn = document.getElementById('create-event-btn');
        if (createEventBtn) {
            createEventBtn.addEventListener('click', () => {
                this.components.eventManager.showNotification(
                    '🚧 Event creation coming soon! Join existing events for now.',
                    'info'
                );
            });
        }
        
        // Performance optimization: Lazy load images
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src;
                        img.classList.remove('lazy');
                        imageObserver.unobserve(img);
                    }
                });
            });
            
            document.querySelectorAll('img[data-src]').forEach(img => {
                imageObserver.observe(img);
            });
        }
        
        // Service worker registration for PWA features
        if ('serviceWorker' in navigator) {
            window.addEventListener('load', () => {
                navigator.serviceWorker.register('/sw.js')
                    .then(registration => {
                        console.log('SW registered: ', registration);
                    })
                    .catch(registrationError => {
                        console.log('SW registration failed: ', registrationError);
                    });
            });
        }
    }
}

// ===== GLOBAL EXPORTS FOR INLINE EVENT HANDLERS =====
window.EventManager = null;
window.WeatherWidget = null;

// ===== APP STARTUP =====
document.addEventListener('DOMContentLoaded', () => {
    const app = new ShoreSquadApp();
    
    // Make components available globally for inline handlers
    window.EventManager = app.components?.eventManager;
    window.WeatherWidget = app.components?.weather;
});

// ===== ADDITIONAL CSS STYLES FOR DYNAMIC COMPONENTS =====
// Add these styles dynamically
const additionalStyles = `
<style>
/* Event Cards */
.event-card {
    background: white;
    border-radius: var(--radius-xl);
    padding: var(--spacing-lg);
    box-shadow: var(--shadow-sm);
    transition: all var(--transition-normal);
}

.event-card:hover {
    transform: translateY(-4px);
    box-shadow: var(--shadow-lg);
}

.event-card__header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: var(--spacing-md);
}

.event-card__title {
    font-size: var(--font-size-lg);
    font-weight: var(--font-weight-semibold);
    color: var(--color-dark);
    margin: 0;
}

.event-card__difficulty {
    padding: var(--spacing-xs) var(--spacing-sm);
    border-radius: var(--radius-full);
    font-size: var(--font-size-xs);
    font-weight: var(--font-weight-medium);
    text-transform: uppercase;
}

.event-card__difficulty--easy {
    background: var(--color-success);
    color: white;
}

.event-card__difficulty--medium {
    background: var(--color-accent);
    color: white;
}

.event-card__difficulty--hard {
    background: var(--color-dark);
    color: white;
}

.event-card__details {
    margin-bottom: var(--spacing-md);
}

.event-card__detail {
    display: flex;
    align-items: center;
    gap: var(--spacing-sm);
    margin-bottom: var(--spacing-xs);
    font-size: var(--font-size-sm);
}

.event-card__icon {
    width: 20px;
}

.event-card__description {
    color: var(--color-gray);
    margin-bottom: var(--spacing-md);
    line-height: 1.6;
}

.attendance-bar {
    background: var(--color-light-gray);
    height: 6px;
    border-radius: var(--radius-full);
    overflow: hidden;
    margin-bottom: var(--spacing-xs);
}

.attendance-bar__fill {
    background: var(--color-success);
    height: 100%;
    transition: width var(--transition-normal);
}

.attendance-text {
    font-size: var(--font-size-xs);
    color: var(--color-gray);
}

.event-card__actions {
    display: flex;
    gap: var(--spacing-sm);
    margin-top: var(--spacing-md);
}

.btn--small {
    padding: var(--spacing-xs) var(--spacing-sm);
    font-size: var(--font-size-xs);
}

/* Weather Widget */
.weather__content {
    text-align: left;
    max-width: 400px;
    margin: 0 auto;
}

.weather__main {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-bottom: var(--spacing-lg);
}

.weather__location {
    font-size: var(--font-size-sm);
    color: var(--color-gray);
    margin-bottom: var(--spacing-xs);
}

.weather__temp {
    font-size: var(--font-size-4xl);
    font-weight: var(--font-weight-bold);
    color: var(--color-primary);
    margin-bottom: var(--spacing-xs);
}

.weather__condition {
    font-size: var(--font-size-lg);
    font-weight: var(--font-weight-medium);
}

.weather__details {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: var(--spacing-md);
    margin-bottom: var(--spacing-lg);
    padding: var(--spacing-lg);
    background: white;
    border-radius: var(--radius-lg);
}

.weather__detail {
    text-align: center;
}

.weather__label {
    display: block;
    font-size: var(--font-size-xs);
    color: var(--color-gray);
    margin-bottom: var(--spacing-xs);
}

.weather__value {
    display: block;
    font-weight: var(--font-weight-semibold);
    color: var(--color-dark);
}

.weather__beach-condition {
    text-align: center;
    padding: var(--spacing-md);
    background: var(--color-success);
    color: white;
    border-radius: var(--radius-lg);
    font-weight: var(--font-weight-medium);
}

/* Map Components */
.user-location-marker {
    font-size: 20px;
    text-shadow: 1px 1px 2px rgba(0,0,0,0.5);
}

.event-marker {
    font-size: 16px;
    filter: drop-shadow(1px 1px 2px rgba(0,0,0,0.3));
}

.map-popup h4 {
    margin-bottom: var(--spacing-xs);
    color: var(--color-dark);
}

.map-popup p {
    margin-bottom: var(--spacing-xs);
    font-size: var(--font-size-sm);
}

.map-error {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 100%;
    color: var(--color-gray);
    text-align: center;
}

/* Notifications */
.notification {
    position: fixed;
    top: 100px;
    right: 20px;
    background: white;
    border-radius: var(--radius-lg);
    padding: var(--spacing-md);
    box-shadow: var(--shadow-lg);
    display: flex;
    align-items: center;
    gap: var(--spacing-md);
    z-index: 1000;
    max-width: 300px;
    animation: slideIn 0.3s ease-out;
}

.notification--success {
    border-left: 4px solid var(--color-success);
}

.notification--error {
    border-left: 4px solid var(--color-accent);
}

.notification--info {
    border-left: 4px solid var(--color-primary);
}

.notification__close {
    background: none;
    border: none;
    font-size: var(--font-size-lg);
    cursor: pointer;
    color: var(--color-gray);
}

@keyframes slideIn {
    from {
        transform: translateX(100%);
        opacity: 0;
    }
    to {
        transform: translateX(0);
        opacity: 1;
    }
}

/* Form Error */
.form-error {
    background: var(--color-accent);
    color: white;
    padding: var(--spacing-sm);
    border-radius: var(--radius-md);
    margin-top: var(--spacing-sm);
    font-size: var(--font-size-sm);
    text-align: center;
}

/* Events Empty State */
.events__empty {
    grid-column: 1 / -1;
    text-align: center;
    padding: var(--spacing-2xl);
    color: var(--color-gray);
}
</style>
`;

// Inject additional styles
document.head.insertAdjacentHTML('beforeend', additionalStyles);