const shoppingList = [];


const itemInput = document.getElementById('itemInput');
const searchInput = document.getElementById('searchInput');
const listDisplay = document.getElementById('shoppingListDisplay');
const messageArea = document.getElementById('messageArea');
const searchResults = document.getElementById('searchResults');

/**Adds a unique item to the shopping list
 */
function handleAddItem() {
    const newItem = itemInput.value.trim();

    if (newItem === '') {
        showMessage('Please enter an item.', 'warning');
        return;
    }

    if (shoppingList.includes(newItem.toLowerCase())) {
        showMessage(`"${newItem}" is already on the list.`, 'error');
    } else {
        shoppingList.push(newItem.toLowerCase());
        itemInput.value = '';
        updateListDisplay();
        showMessage(`Added "${newItem}" to your shopping list.`, 'success');
    }
}

/**
 * Removes the last item from the list
 */
function handleRemoveLastItem() {
    if (shoppingList.length === 0) {
        showMessage('Your shopping list is already empty.', 'warning');
        return;
    }

    const removedItem = shoppingList.pop();
    updateListDisplay();
    showMessage(`Removed "${removedItem}" from your list.`, 'success');
}

/**
 * Filters the list based on the search term and displays results
 */
function handleSearch() {
    const term = searchInput.value.trim().toLowerCase();

    if (term === '') {
        showMessage('Please enter a search term.', 'warning');
        return;
    }

    const filtered = shoppingList.filter(item => item.includes(term));

    if (filtered.length === 0) {
        searchResults.innerHTML = `<div class="search-results">No items match "${term}".</div>`;
    } else {
        const resultHTML = filtered.map(item => `<li>${item}</li>`).join('');
        searchResults.innerHTML = `<div class="search-results"><ul>${resultHTML}</ul></div>`;
    }
}

/**
 * Updates the displayed list in the browser
 */
function updateListDisplay() {
    listDisplay.innerHTML = '';
    shoppingList.forEach(item => {
        const li = document.createElement('li');
        li.textContent = item;
        listDisplay.appendChild(li);
    });
    searchResults.innerHTML = ''; // Clear search results when list updates
}

/**
 * Displays a message with styling
 */
function showMessage(text, type) {
    messageArea.innerHTML = `<div class="message ${type}">${text}</div>`;
    setTimeout(() => {
        messageArea.innerHTML = '';
    }, 3000);
}

