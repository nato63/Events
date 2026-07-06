# Events Manager

A simple event tracking website.

## How It Works

### JavaScript Code (script.js) - Line by Line

```javascript
// Get elements
const input = document.getElementById('eventInput');   
// Gets the text input box where you type event names

const date = document.getElementById('dateInput');     
// Gets the date picker where you select a date

const list = document.getElementById('eventList');     
// Gets the empty list (ul) where events will be displayed

// Add event function
function addEvent() {                                  
// Creates a function named addEvent that runs when you click Add

    if (input.value === '' || date.value === '') {    
    // Checks if either the event name or date field is empty
    
        alert('Fill in both fields');                  
        // Shows a popup warning message
        
        return;                                        
        // Stops the function from continuing
    }
    
    // Create list item
    const li = document.createElement('li');           
    // Creates a new <li> (list item) element in memory
    
    li.innerHTML = `${input.value} - ${date.value} <button onclick="this.parentElement.remove()">✕</button>`;
    // Puts the event name, date, and a delete button inside the li
    // onclick="this.parentElement.remove()" deletes the entire list item when clicked
    
    list.appendChild(li);                             
    // Adds the new list item to the end of the event list on the page
    
    // Clear inputs
    input.value = '';                                 
    // Empties the text box after adding the event
    
    date.value = '';                                 
    // Empties the date picker after adding the event
}

// Add on Enter key
input.addEventListener('keypress', function(e) {      
// Listens for keyboard presses while typing in the text box

    if (e.key === 'Enter') addEvent();               
    // If the Enter key is pressed, automatically run addEvent()
});