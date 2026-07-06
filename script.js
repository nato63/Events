// Get elements
const input = document.getElementById('eventInput');
const date = document.getElementById('dateInput');
const list = document.getElementById('eventList');

// Add event
function addEvent() {
    if (input.value === '' || date.value === '') {
        alert('Fill in both fields');
        return;
    }
    
    // Create list item
    const li = document.createElement('li');
    li.innerHTML = `${input.value} - ${date.value} <button onclick="this.parentElement.remove()">✕</button>`;
    list.appendChild(li);
    
    // Clear inputs
    input.value = '';
    date.value = '';
}

// Add on Enter key
input.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') addEvent();
});