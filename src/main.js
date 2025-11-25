import './style.css';
import { conversionCategories, convert } from './conversions.js';
import {
  createCategoryNav,
  createConversionCard,
  createHistoryPanel,
  createQuickConversions
} from './components.js';

// Register Service Worker for PWA
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {
      // Service worker registration failed, app still works
    });
  });
}

// Application State
const state = {
  currentCategory: 'length',
  fromValue: '',
  toValue: '',
  fromUnit: 'meter',
  toUnit: 'kilometer',
  history: JSON.parse(localStorage.getItem('conversionHistory') || '[]'),
};

// Initialize default units for each category
const defaultUnits = {
  length: { from: 'meter', to: 'kilometer' },
  weight: { from: 'kilogram', to: 'pound' },
  temperature: { from: 'celsius', to: 'fahrenheit' },
  volume: { from: 'liter', to: 'gallon' },
  area: { from: 'squareMeter', to: 'squareFoot' },
  speed: { from: 'kilometerPerHour', to: 'milePerHour' },
  time: { from: 'hour', to: 'minute' },
};

/**
 * Perform conversion and update state
 */
function performConversion(value, fromUnit, toUnit) {
  state.fromValue = value;
  state.fromUnit = fromUnit;
  state.toUnit = toUnit;

  if (value === '' || isNaN(value)) {
    state.toValue = '';
  } else {
    state.toValue = convert(value, fromUnit, toUnit, state.currentCategory);
  }

  renderConversionCard();
}

/**
 * Swap units
 */
function swapUnits() {
  const temp = state.fromUnit;
  state.fromUnit = state.toUnit;
  state.toUnit = temp;

  // Swap values too
  const tempValue = state.fromValue;
  state.fromValue = state.toValue;
  state.toValue = tempValue;

  renderConversionCard();
}

/**
 * Change category
 */
function changeCategory(category) {
  state.currentCategory = category;

  // Set default units for the new category
  const defaults = defaultUnits[category];
  const units = Object.keys(conversionCategories[category].units);

  state.fromUnit = defaults.from || units[0];
  state.toUnit = defaults.to || units[1];
  state.fromValue = '';
  state.toValue = '';

  renderApp();
}

/**
 * Add conversion to history
 */
function addToHistory(item) {
  state.history.push(item);

  // Keep only last 20 items
  if (state.history.length > 20) {
    state.history.shift();
  }

  localStorage.setItem('conversionHistory', JSON.stringify(state.history));
  renderHistoryPanel();

  // Show a brief animation
  const historyPanel = document.querySelector('.history-panel');
  historyPanel.style.transform = 'scale(1.02)';
  setTimeout(() => {
    historyPanel.style.transform = 'scale(1)';
  }, 200);
}

/**
 * Clear history
 */
function clearHistory() {
  if (confirm('Are you sure you want to clear all conversion history?')) {
    state.history = [];
    localStorage.setItem('conversionHistory', JSON.stringify(state.history));
    renderHistoryPanel();
  }
}

/**
 * Restore conversion from history
 */
function restoreConversion(item) {
  if (item.category !== state.currentCategory) {
    changeCategory(item.category);
  }

  state.fromValue = item.fromValue;
  state.fromUnit = item.fromUnit;
  state.toUnit = item.toUnit;
  state.toValue = item.toValue;

  renderConversionCard();
}

/**
 * Handle quick conversion
 */
function handleQuickConversion(from, to) {
  state.fromUnit = from;
  state.toUnit = to;

  if (state.fromValue) {
    performConversion(state.fromValue, from, to);
  } else {
    renderConversionCard();
  }
}

/**
 * Render the category navigation
 */
function renderCategoryNav() {
  const navContainer = document.getElementById('category-nav-container');
  const nav = createCategoryNav(state.currentCategory, changeCategory);
  navContainer.innerHTML = '';
  navContainer.appendChild(nav);
}

/**
 * Render the conversion card
 */
function renderConversionCard() {
  const cardContainer = document.getElementById('conversion-card-container');
  const card = createConversionCard(
    state.currentCategory,
    state,
    performConversion,
    swapUnits,
    addToHistory
  );
  cardContainer.innerHTML = '';
  cardContainer.appendChild(card);
}

/**
 * Render the quick conversions
 */
function renderQuickConversions() {
  const quickContainer = document.getElementById('quick-conversions-container');
  const quick = createQuickConversions(state.currentCategory, handleQuickConversion);
  quickContainer.innerHTML = '';
  quickContainer.appendChild(quick);
}

/**
 * Render the history panel
 */
function renderHistoryPanel() {
  const historyContainer = document.getElementById('history-panel-container');
  const panel = createHistoryPanel(state.history, clearHistory, restoreConversion);
  historyContainer.innerHTML = '';
  historyContainer.appendChild(panel);
}

/**
 * Render the entire app
 */
function renderApp() {
  renderCategoryNav();
  renderConversionCard();
  renderQuickConversions();
  renderHistoryPanel();
}

/**
 * Initialize the app
 */
function init() {
  const app = document.querySelector('#app');

  app.innerHTML = `
    <header class="app-header">
      <h1 class="app-title">✨ Unit Converter Pro</h1>
      <p class="app-subtitle">Convert anything, anywhere, anytime</p>
    </header>
    
    <div id="category-nav-container"></div>
    
    <div class="main-content">
      <div class="left-column">
        <div id="conversion-card-container"></div>
        <div id="quick-conversions-container"></div>
      </div>
      <div id="history-panel-container"></div>
    </div>
  `;

  renderApp();

  // Add keyboard shortcuts for better UX
  document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + S: Save to history
    if ((e.ctrlKey || e.metaKey) && e.key === 's') {
      e.preventDefault();
      const fromInput = document.getElementById('from-value');
      if (fromInput && state.fromValue && state.toValue) {
        addToHistory({
          category: state.currentCategory,
          fromValue: state.fromValue,
          fromUnit: state.fromUnit,
          toValue: state.toValue,
          toUnit: state.toUnit,
          timestamp: Date.now()
        });

        // Show visual feedback
        const btn = document.getElementById('add-history-btn');
        if (btn) {
          btn.style.transform = 'scale(1.1)';
          setTimeout(() => { btn.style.transform = 'scale(1)'; }, 200);
        }
      }
    }

    // Ctrl/Cmd + Shift + S: Swap units
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'S') {
      e.preventDefault();
      swapUnits();
    }

    // Number keys (1-7) for quick category switch
    if (e.key >= '1' && e.key <= '7' && !e.ctrlKey && !e.metaKey) {
      const categories = Object.keys(conversionCategories);
      const index = parseInt(e.key) - 1;
      if (index < categories.length && document.activeElement.tagName !== 'INPUT') {
        changeCategory(categories[index]);
      }
    }
  });
}

// Start the app
init();
