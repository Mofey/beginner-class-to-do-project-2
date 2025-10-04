/*
  File: js/script.js
  Purpose: Interactive functionality for beginner web development learning project
  Author: Teacher Example
  Date: 2025
  License: MIT
  
  This JavaScript demonstrates:
  - ES6+ syntax (const, let, arrow functions, template literals)
  - DOM manipulation and event handling
  - localStorage for data persistence
  - Array methods (map, filter, forEach)
  - Modern JavaScript best practices for beginners
  
  Browser Support: Modern browsers that support ES6+ (2015+)
  Dependencies: None - vanilla JavaScript only
*/

// 
// ES6 FEATURE EXPLANATION: const vs let vs var
// 
// In modern JavaScript, we prefer:
// - `const` for variables that won't be reassigned (most cases)
// - `let` for variables that will change (loop counters, reassignments)
// - Avoid `var` due to confusing scoping rules
// 
// Example of old vs new:
// OLD: var taskList = []; // function-scoped, can cause bugs
// NEW: const taskList = []; // block-scoped, prevents accidental reassignment
// 

/*
  APPLICATION STATE
  We'll store our tasks in a simple array. Each task is an object with:
  - id: unique identifier (timestamp when created)
  - text: the task description
  - completed: boolean indicating if task is done
*/
let tasks = []; // Using let because we'll reassign this array when loading from localStorage

/*
  DOM ELEMENT REFERENCES
  We'll store references to DOM elements we'll use multiple times.
  Using const because these references won't change.
  
  ES6 FEATURE: const prevents accidental reassignment of these references
*/
const todoForm = document.getElementById('todoForm');
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');
const emptyMessage = document.getElementById('emptyMessage');

/*
  LOCALSTORAGE CONFIGURATION
  Using a constant for the localStorage key makes it easy to change later
  and prevents typos throughout the code.
*/
const STORAGE_KEY = 'learning-website-tasks';

/**
 * Initialize the application when the page loads
 * This function sets up event listeners and loads saved tasks
 */
function initializeApp() {
  console.log('📚 Learning Website JavaScript loaded!'); // Debug log - shows app is starting
  
  // Load any previously saved tasks from localStorage
  loadTasksFromStorage();
  
  // Set up form submission event listener
  setupEventListeners();
  
  // Render the initial task list (might be empty or have loaded tasks)
  renderTaskList();
  
  console.log('✅ App initialized with', tasks.length, 'tasks'); // Debug log - shows how many tasks loaded
}

/**
 * Set up all event listeners for the application
 * Separating this makes the code more organized and easier to understand
 */
function setupEventListeners() {
  /*
    FORM SUBMISSION EVENT
    preventDefault() stops the form from doing a traditional page reload
    This is crucial for single-page applications and better user experience
  */
  todoForm.addEventListener('submit', (event) => {
    event.preventDefault(); // Prevent form from reloading the page
    handleAddTask();
  });
  
  /*
    ES6 FEATURE: Arrow Functions
    The syntax above using => is called an arrow function
    It's shorter than writing: function(event) { ... }
    
    Compare:
    OLD: todoForm.addEventListener('submit', function(event) { ... });
    NEW: todoForm.addEventListener('submit', (event) => { ... });
    
    Arrow functions are especially nice for short callback functions
  */
}

/**
 * Handle adding a new task
 * Validates input, creates task object, updates state and UI
 */
function handleAddTask() {
  // Get the task text and remove extra whitespace
  const taskText = taskInput.value.trim();
  
  // Validate input - don't add empty tasks
  if (taskText === '') {
    // Focus back to input for better user experience
    taskInput.focus();
    return; // Exit early if input is empty
  }
  
  /*
    CREATE NEW TASK OBJECT
    ES6 FEATURE: Object shorthand property
    When the property name matches the variable name, you can just write it once
    
    COMPARE:
    OLD: { text: taskText, completed: completed, id: id }
    NEW: { text: taskText, completed, id } // when variable names match
  */
  const newTask = {
    id: Date.now(), // Simple unique ID using timestamp
    text: taskText,
    completed: false
  };
  
  // Add new task to the beginning of the array (most recent first)
  tasks.unshift(newTask);
  
  // Clear the input field
  taskInput.value = '';
  
  // Save to localStorage and update the display
  saveTasksToStorage();
  renderTaskList();
  
  console.log('✅ Added task:', newTask); // Debug log - shows what was added
}

/**
 * Toggle a task's completed status
 * @param {number} taskId - The unique ID of the task to toggle
 */
function toggleTaskCompletion(taskId) {
  /*
    ES6 FEATURE: Array.find() method
    This finds the first task where the condition is true
    Much cleaner than writing a for loop
  */
  const task = tasks.find(task => task.id === taskId);
  
  if (task) {
    task.completed = !task.completed; // Flip the boolean value
    saveTasksToStorage();
    renderTaskList();
    
    console.log('🔄 Toggled task:', task.text, 'completed:', task.completed);
  }
}

/**
 * Delete a task from the list
 * @param {number} taskId - The unique ID of the task to delete
 */
function deleteTask(taskId) {
  /*
    ES6 FEATURE: Array.filter() method
    This creates a new array with only tasks that DON'T match the ID
    Much cleaner than splice() or manual array manipulation
    
    The filter method keeps all items where the condition returns true
    So we keep all tasks where task.id !== taskId (not equal to the one we want to delete)
  */
  const originalLength = tasks.length;
  tasks = tasks.filter(task => task.id !== taskId);
  
  // Only save and re-render if a task was actually removed
  if (tasks.length < originalLength) {
    saveTasksToStorage();
    renderTaskList();
    console.log('🗑️ Deleted task with ID:', taskId);
  }
}

/**
 * Render the complete task list in the DOM
 * This function rebuilds the entire task list HTML
 */
function renderTaskList() {
  // Clear the existing task list
  taskList.innerHTML = '';
  
  /*
    ES6 FEATURE: Template Literals and Array.forEach()
    Template literals (backticks) allow multi-line strings and variable interpolation
    forEach() is a clean way to do something for each array item
    
    COMPARE:
    OLD: 'Click to toggle completion of ' + task.text
    NEW: `Click to toggle completion of ${task.text}`
    
    The ${} syntax inside template literals inserts variable values
  */
  tasks.forEach(task => {
    const taskElement = createTaskElement(task);
    taskList.appendChild(taskElement);
  });
  
  // Update empty message visibility
  updateEmptyMessage();
}

/**
 * Create a single task element (list item) with all its interactive parts
 * @param {Object} task - Task object with id, text, and completed properties
 * @returns {HTMLElement} Complete task list item element
 */
function createTaskElement(task) {
  /*
    ES6 FEATURE: Destructuring assignment
    This extracts properties from an object into individual variables
    
    COMPARE:
    OLD: const id = task.id; const text = task.text; const completed = task.completed;
    NEW: const { id, text, completed } = task;
    
    Much cleaner when you need multiple properties from an object
  */
  const { id, text, completed } = task;
  
  // Create the main list item
  const listItem = document.createElement('li');
  listItem.className = `task-item ${completed ? 'completed' : ''}`;
  
  /*
    ES6 FEATURE: Template Literals for HTML
    Using template literals makes it much easier to create HTML with variables
    The backticks allow multi-line strings and ${} for variable interpolation
  */
  listItem.innerHTML = `
    <input 
      type="checkbox" 
      class="task-checkbox"
      ${completed ? 'checked' : ''}
      aria-label="Mark task as ${completed ? 'incomplete' : 'complete'}"
    >
    <span class="task-text">${escapeHtml(text)}</span>
    <button 
      class="delete-btn"
      aria-label="Delete task: ${escapeHtml(text)}"
    >
      Delete
    </button>
  `;
  
  /*
    EVENT LISTENERS for this specific task
    We attach these to the individual elements within each task
    This is called "event delegation" - each element handles its own events
  */
  
  // Checkbox toggle handler
  const checkbox = listItem.querySelector('.task-checkbox');
  checkbox.addEventListener('change', () => {
    toggleTaskCompletion(id);
  });
  
  // Delete button handler
  const deleteButton = listItem.querySelector('.delete-btn');
  deleteButton.addEventListener('click', () => {
    // Optional: Ask for confirmation on delete
    if (confirm(`Are you sure you want to delete "${text}"?`)) {
      deleteTask(id);
    }
  });
  
  return listItem;
}

/**
 * Utility function to escape HTML in user input
 * This prevents XSS attacks if users enter HTML/JavaScript in task text
 * @param {string} text - Raw text that might contain HTML
 * @returns {string} HTML-safe text
 */
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

/**
 * Update the visibility of the empty message
 * Shows message when no tasks exist, hides when tasks are present
 */
function updateEmptyMessage() {
  if (tasks.length === 0) {
    emptyMessage.style.display = 'block';
  } else {
    emptyMessage.style.display = 'none';
  }
}

/**
 * Save the current tasks array to localStorage
 * localStorage only stores strings, so we use JSON.stringify to convert our array
 */
function saveTasksToStorage() {
  try {
    /*
      ES6 FEATURE: JSON methods for data serialization
      JSON.stringify() converts a JavaScript object/array into a string
      This is necessary because localStorage can only store strings
      
      WHAT HAPPENS:
      tasks = [{ id: 123, text: "Learn JS", completed: false }]
      JSON.stringify(tasks) = '[{"id":123,"text":"Learn JS","completed":false}]'
    */
    const tasksJson = JSON.stringify(tasks);
    localStorage.setItem(STORAGE_KEY, tasksJson);
    
    console.log('💾 Saved', tasks.length, 'tasks to localStorage'); // Debug log
  } catch (error) {
    console.error('❌ Failed to save tasks:', error);
    // In a real app, you might show a user-friendly error message here
  }
}

/**
 * Load tasks from localStorage and update the tasks array
 * Handles cases where no data exists or data is corrupted
 */
function loadTasksFromStorage() {
  try {
    const savedTasks = localStorage.getItem(STORAGE_KEY);
    
    if (savedTasks) {
      /*
        ES6 FEATURE: JSON.parse() for data deserialization
        JSON.parse() converts a JSON string back into JavaScript objects/arrays
        This reverses what JSON.stringify() did when saving
        
        WHAT HAPPENS:
        savedTasks = '[{"id":123,"text":"Learn JS","completed":false}]'
        JSON.parse(savedTasks) = [{ id: 123, text: "Learn JS", completed: false }]
      */
      tasks = JSON.parse(savedTasks);
      console.log('📂 Loaded', tasks.length, 'tasks from localStorage'); // Debug log
    } else {
      // No saved tasks found - initialize with demo tasks for learning
      initializeDemoTasks();
    }
  } catch (error) {
    console.error('❌ Failed to load tasks:', error);
    // If data is corrupted, start fresh
    tasks = [];
    initializeDemoTasks();
  }
}

/**
 * Initialize the app with some demo tasks for educational purposes
 * This helps students see how the app works immediately
 * 
 * NOTE FOR TEACHERS: Remove this function or make it conditional
 * if you want students to start with a completely empty list
 */
function initializeDemoTasks() {
  /*
    ES6 FEATURE: Array literal with objects
    This creates an array with multiple task objects in one go
    Each object uses the same structure as user-created tasks
  */
  tasks = [
    {
      id: Date.now() - 2000, // Slightly older timestamp
      text: "Learn HTML semantic elements",
      completed: true
    },
    {
      id: Date.now() - 1000, // Slightly older timestamp  
      text: "Practice CSS Grid and Flexbox",
      completed: false
    },
    {
      id: Date.now(), // Current timestamp
      text: "Master JavaScript ES6+ features",
      completed: false
    }
  ];
  
  // Save the demo tasks so they persist
  saveTasksToStorage();
  
  console.log('🎯 Initialized with demo tasks for learning');
}

/*
  ES6 FEATURE: DOMContentLoaded Event
  This ensures our JavaScript runs after the HTML is fully loaded
  It's safer than putting scripts in the <head> and more reliable than window.onload
  
  ALTERNATIVE APPROACHES:
  1. Put <script> at bottom of <body> (what we do in this project)
  2. Use DOMContentLoaded event (shown below)
  3. Use window.onload (waits for images too, slower)
*/

// Initialize the application when the DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  initializeApp();
  // Scroll to top when Home nav link is clicked
  const homeNavLink = document.querySelector('.nav-list .nav-link');
  if (homeNavLink) {
    homeNavLink.addEventListener('click', function(e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
});

/*
  DEBUGGING TIPS FOR STUDENTS:
  
  1. Open Browser Developer Tools (F12)
  2. Go to Console tab to see our console.log messages
  3. Go to Application tab → Local Storage to see saved tasks
  4. Try these in the console:
     - tasks (see current tasks array)
     - localStorage.getItem('learning-website-tasks') (see saved data)
     - localStorage.clear() (clear all saved data - page will reset)
  
  5. Common issues to check:
     - Are there any red error messages in Console?
     - Is the localStorage key spelled correctly?
     - Are event listeners properly attached?
     - Is the HTML structure correct (matching our selectors)?
*/