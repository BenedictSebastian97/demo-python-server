function showAlert() {
    alert('Hello from the containerized server! 🎉');
    updateTimestamp();
}

function updateTimestamp() {
    const now = new Date();
    document.getElementById('timestamp').textContent = 
        `Last interaction: ${now.toLocaleString()}`;
}

// Update timestamp when page loads
window.onload = function() {
    updateTimestamp();
};
