function updateClock() {
    const now = new Date();

    // Format time (HH:MM:SS)
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    hours = hours < 10 ? '0' + hours : hours;
    minutes = minutes < 10 ? '0' + minutes : minutes;
    seconds = seconds < 10 ? '0' + seconds : seconds;

    const timeString = `${hours}:${minutes}:${seconds}`;

    // Format date
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

    const dayName = days[now.getDay()];
    const day = now.getDate();
    const month = months[now.getMonth()];
    const year = now.getFullYear();

    const dateString = `${dayName}, ${month} ${day}, ${year}`;

    // Get greeting message based on time of day
    let greeting = '';
    const hour = now.getHours();
    
    if (hour < 12) {
        greeting = '🌅 Good Morning!';
    } else if (hour < 18) {
        greeting = '🌤️ Good Afternoon!';
    } else {
        greeting = '🌙 Good Evening!';
    }

    // Display data on the page
    document.getElementById('timeDisplay').textContent = timeString;
    document.getElementById('dateDisplay').textContent = dateString;
    document.getElementById('greeting').textContent = greeting;
}

// Run the clock once immediately
updateClock();

// Update the clock every second
setInterval(updateClock, 1000);