// DOM elements
const display = document.getElementById('display');
const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const resetBtn = document.getElementById('resetBtn');
const lapBtn = document.getElementById('lapBtn');
const lapsList = document.getElementById('lapsList');

// Stopwatch variables
let startTime = 0;
let elapsedTime = 0;
let timerInterval = null;
let lapCount = 0;
let running = false;

// Initialize buttons
stopBtn.disabled = true;
lapBtn.disabled = true;

// Format time to display as 00:00:00.00
function formatTime(time) {
  const hours = Math.floor(time / 3600000);
  const minutes = Math.floor((time % 3600000) / 60000);
  const seconds = Math.floor((time % 60000) / 1000);
  const milliseconds = Math.floor((time % 1000) / 10);

  return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}.${milliseconds.toString().padStart(2, '0')}`;
}

// Update display function
function updateDisplay() {
  const currentTime = Date.now();
  elapsedTime = currentTime - startTime;
  display.textContent = formatTime(elapsedTime);
}

// Start button click handler
startBtn.addEventListener('click', () => {
  if (!running) {
    running = true;
    startBtn.disabled = true;
    stopBtn.disabled = false;
    lapBtn.disabled = false;
    
    // Adjust start time to account for any previous elapsed time
    startTime = Date.now() - elapsedTime;
    
    // Start the timer interval
    timerInterval = setInterval(updateDisplay, 10);
  }
});

// Stop button click handler
stopBtn.addEventListener('click', () => {
  if (running) {
    running = false;
    clearInterval(timerInterval);
    startBtn.disabled = false;
    stopBtn.disabled = true;
  }
});

// Reset button click handler
resetBtn.addEventListener('click', () => {
  clearInterval(timerInterval);
  running = false;
  startBtn.disabled = false;
  stopBtn.disabled = true;
  lapBtn.disabled = true;
  
  // Reset all values
  elapsedTime = 0;
  startTime = 0;
  display.textContent = formatTime(0);
  
  // Clear laps
  lapsList.innerHTML = '';
  lapCount = 0;
});

// Lap button click handler
lapBtn.addEventListener('click', () => {
  if (running) {
    lapCount++;
    const lapTime = elapsedTime;
    
    // Create lap item
    const lapItem = document.createElement('li');
    
    // Create lap number
    const lapNumber = document.createElement('span');
    lapNumber.textContent = `Lap ${lapCount}`;
    
    // Create lap time
    const lapTimeElement = document.createElement('span');
    lapTimeElement.textContent = formatTime(lapTime);
    
    // Add elements to lap item
    lapItem.appendChild(lapNumber);
    lapItem.appendChild(lapTimeElement);
    
    // Add lap item to laps list
    lapsList.prepend(lapItem);
  }
});
