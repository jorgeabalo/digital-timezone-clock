// Timezone configurations
const timezones = [
    { id: 'ny-clock', timezone: 'America/New_York', label: 'New York' },
    { id: 'london-clock', timezone: 'Europe/London', label: 'London' },
    { id: 'paris-clock', timezone: 'Europe/Paris', label: 'Paris' },
    { id: 'dubai-clock', timezone: 'Asia/Dubai', label: 'Dubai' },
    { id: 'tokyo-clock', timezone: 'Asia/Tokyo', label: 'Tokyo' },
    { id: 'sydney-clock', timezone: 'Australia/Sydney', label: 'Sydney' },
    { id: 'la-clock', timezone: 'America/Los_Angeles', label: 'Los Angeles' },
    { id: 'singapore-clock', timezone: 'Asia/Singapore', label: 'Singapore' }
];

// Function to format time with leading zeros
function formatTime(hours, minutes, seconds) {
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

// Function to get time in specific timezone
function getTimeInTimezone(timezone) {
    const formatter = new Intl.DateTimeFormat('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
        timeZone: timezone
    });
    
    const parts = formatter.formatToParts(new Date());
    const time = {};
    
    parts.forEach(part => {
        if (part.type !== 'literal') {
            time[part.type] = part.value;
        }
    });
    
    return `${time.hour}:${time.minute}:${time.second}`;
}

// Function to update all clocks
function updateClocks() {
    timezones.forEach(tz => {
        const clockElement = document.getElementById(tz.id);
        const time = getTimeInTimezone(tz.timezone);
        clockElement.textContent = time;
    });
}

// Update clocks immediately on load
updateClocks();

// Update clocks every second
setInterval(updateClocks, 1000);

// Optional: Add animation effect when time updates
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.02); }
        100% { transform: scale(1); }
    }
    
    .digital-clock.updating {
        animation: pulse 0.3s ease-in-out;
    }
`;
document.head.appendChild(style);

// Add update animation
function updateClocksWithAnimation() {
    timezones.forEach(tz => {
        const clockElement = document.getElementById(tz.id);
        const time = getTimeInTimezone(tz.timezone);
        
        if (clockElement.textContent !== time) {
            clockElement.classList.remove('updating');
            // Trigger reflow to restart animation
            void clockElement.offsetWidth;
            clockElement.classList.add('updating');
            clockElement.textContent = time;
            
            setTimeout(() => {
                clockElement.classList.remove('updating');
            }, 300);
        }
    });
}

// Replace the interval with animated version
clearInterval(window.updateInterval);
window.updateInterval = setInterval(updateClocksWithAnimation, 1000);