import { conversionCategories, convert, formatNumber } from './conversions.js';

/**
 * Create the category navigation component
 * @param {string} activeCategory - The currently active category
 * @param {Function} onCategoryChange - Callback when category changes
 * @returns {HTMLElement} The navigation element
 */
export function createCategoryNav(activeCategory, onCategoryChange) {
    const nav = document.createElement('nav');
    nav.className = 'category-nav';

    Object.keys(conversionCategories).forEach(categoryKey => {
        const category = conversionCategories[categoryKey];
        const button = document.createElement('button');
        button.className = `category-btn ${categoryKey === activeCategory ? 'active' : ''}`;
        button.innerHTML = `
      <span class="category-icon">${category.icon}</span>
      <span class="category-name">${category.name}</span>
    `;
        button.onclick = () => onCategoryChange(categoryKey);
        nav.appendChild(button);
    });

    return nav;
}

/**
 * Create the conversion card component
 * @param {string} category - The current category
 * @param {Object} state - The conversion state
 * @param {Function} onConvert - Callback when conversion happens
 * @param {Function} onSwap - Callback when units are swapped
 * @param {Function} onAddToHistory - Callback to add to history
 * @returns {HTMLElement} The conversion card element
 */
export function createConversionCard(category, state, onConvert, onSwap, onAddToHistory) {
    const card = document.createElement('div');
    card.className = 'conversion-card';

    const categoryData = conversionCategories[category];
    const unitKeys = Object.keys(categoryData.units);

    card.innerHTML = `
    <div class="conversion-header">
      <h2>${categoryData.icon} ${categoryData.name} Converter</h2>
    </div>
    
    <div class="conversion-body">
      <div class="input-group">
        <label for="from-value">From</label>
        <div class="input-row">
          <input 
            type="number" 
            id="from-value" 
            class="value-input" 
            placeholder="Enter value"
            value="${state.fromValue}"
          >
          <select id="from-unit" class="unit-select">
            ${unitKeys.map(key => `
              <option value="${key}" ${key === state.fromUnit ? 'selected' : ''}>
                ${categoryData.units[key].name} (${categoryData.units[key].symbol})
              </option>
            `).join('')}
          </select>
        </div>
      </div>
      
      <button class="swap-btn" id="swap-btn" title="Swap units">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M7 16V4M7 4L3 8M7 4l4 4"/>
          <path d="M17 8v12m0 0l4-4m-4 4l-4-4"/>
        </svg>
      </button>
      
      <div class="input-group">
        <label for="to-value">To</label>
        <div class="input-row">
          <input 
            type="number" 
            id="to-value" 
            class="value-input result-input" 
            placeholder="Result"
            value="${state.toValue}"
            readonly
          >
          <select id="to-unit" class="unit-select">
            ${unitKeys.map(key => `
              <option value="${key}" ${key === state.toUnit ? 'selected' : ''}>
                ${categoryData.units[key].name} (${categoryData.units[key].symbol})
              </option>
            `).join('')}
          </select>
        </div>
      </div>
    </div>
    
    <div class="conversion-footer">
      <button class="add-history-btn" id="add-history-btn">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="10"/>
          <path d="M12 6v6l4 2"/>
        </svg>
        Save to History
      </button>
    </div>
  `;

    // Add event listeners
    const fromValueInput = card.querySelector('#from-value');
    const fromUnitSelect = card.querySelector('#from-unit');
    const toUnitSelect = card.querySelector('#to-unit');
    const swapBtn = card.querySelector('#swap-btn');
    const addHistoryBtn = card.querySelector('#add-history-btn');

    fromValueInput.addEventListener('input', (e) => {
        onConvert(e.target.value, fromUnitSelect.value, toUnitSelect.value);
    });

    fromUnitSelect.addEventListener('change', (e) => {
        onConvert(fromValueInput.value, e.target.value, toUnitSelect.value);
    });

    toUnitSelect.addEventListener('change', (e) => {
        onConvert(fromValueInput.value, fromUnitSelect.value, e.target.value);
    });

    swapBtn.addEventListener('click', () => {
        onSwap();
    });

    addHistoryBtn.addEventListener('click', () => {
        if (fromValueInput.value && state.toValue) {
            onAddToHistory({
                category,
                fromValue: fromValueInput.value,
                fromUnit: fromUnitSelect.value,
                toValue: state.toValue,
                toUnit: toUnitSelect.value,
                timestamp: Date.now()
            });
        }
    });

    return card;
}

/**
 * Create the history panel component
 * @param {Array} history - Array of conversion history items
 * @param {Function} onClear - Callback to clear history
 * @param {Function} onRestore - Callback to restore a conversion
 * @returns {HTMLElement} The history panel element
 */
export function createHistoryPanel(history, onClear, onRestore) {
    const panel = document.createElement('div');
    panel.className = 'history-panel';

    panel.innerHTML = `
    <div class="history-header">
      <h3>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="10"/>
          <path d="M12 6v6l4 2"/>
        </svg>
        Recent Conversions
      </h3>
      ${history.length > 0 ? '<button class="clear-history-btn" id="clear-history">Clear All</button>' : ''}
    </div>
    <div class="history-list" id="history-list">
      ${history.length === 0 ?
            '<p class="empty-state">No conversions yet. Start converting to see your history here!</p>' :
            history.slice().reverse().map((item, index) => {
                const category = conversionCategories[item.category];
                const fromUnit = category.units[item.fromUnit];
                const toUnit = category.units[item.toUnit];

                return `
            <div class="history-item" data-index="${history.length - 1 - index}">
              <div class="history-content">
                <span class="history-category">${category.icon} ${category.name}</span>
                <div class="history-conversion">
                  <span class="history-from">${formatNumber(item.fromValue)} ${fromUnit.symbol}</span>
                  <span class="history-arrow">→</span>
                  <span class="history-to">${formatNumber(item.toValue)} ${toUnit.symbol}</span>
                </div>
              </div>
              <button class="restore-btn" data-index="${history.length - 1 - index}">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
                  <path d="M3 3v5h5"/>
                </svg>
              </button>
            </div>
          `;
            }).join('')
        }
    </div>
  `;

    // Add event listeners
    const clearBtn = panel.querySelector('#clear-history');
    if (clearBtn) {
        clearBtn.addEventListener('click', onClear);
    }

    const restoreBtns = panel.querySelectorAll('.restore-btn');
    restoreBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const index = parseInt(e.currentTarget.getAttribute('data-index'));
            onRestore(history[index]);
        });
    });

    return panel;
}

/**
 * Create the quick conversion grid for common conversions
 * @param {string} category - The current category
 * @param {Function} onQuickConvert - Callback when a quick conversion is clicked
 * @returns {HTMLElement} The quick conversion grid
 */
export function createQuickConversions(category, onQuickConvert) {
    const grid = document.createElement('div');
    grid.className = 'quick-conversions';

    const quickConversions = {
        length: [
            { from: 'meter', to: 'foot', label: 'm → ft' },
            { from: 'kilometer', to: 'mile', label: 'km → mi' },
            { from: 'inch', to: 'centimeter', label: 'in → cm' },
        ],
        weight: [
            { from: 'kilogram', to: 'pound', label: 'kg → lb' },
            { from: 'gram', to: 'ounce', label: 'g → oz' },
            { from: 'pound', to: 'kilogram', label: 'lb → kg' },
        ],
        temperature: [
            { from: 'celsius', to: 'fahrenheit', label: '°C → °F' },
            { from: 'fahrenheit', to: 'celsius', label: '°F → °C' },
            { from: 'celsius', to: 'kelvin', label: '°C → K' },
        ],
    };

    const conversions = quickConversions[category];
    if (!conversions) return grid;

    grid.innerHTML = `
    <div class="quick-header">
      <h4>Quick Conversions</h4>
    </div>
    <div class="quick-grid">
      ${conversions.map(conv => `
        <button class="quick-btn" data-from="${conv.from}" data-to="${conv.to}">
          ${conv.label}
        </button>
      `).join('')}
    </div>
  `;

    const quickBtns = grid.querySelectorAll('.quick-btn');
    quickBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const from = e.currentTarget.getAttribute('data-from');
            const to = e.currentTarget.getAttribute('data-to');
            onQuickConvert(from, to);
        });
    });

    return grid;
}
