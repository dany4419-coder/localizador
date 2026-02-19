function updateClock() {
    const now = new Date();
    
    // Formatear hora
    const timeString = now.toLocaleTimeString();
    document.getElementById('time').textContent = timeString;
    
    // Formatear fecha
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const dateString = now.toLocaleDateString('es-ES', options);
    document.getElementById('date').textContent = dateString;
}

// Obtener ubicación
if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition((position) => {
        const lat = position.coords.latitude.toFixed(2);
        const lon = position.coords.longitude.toFixed(2);
        document.getElementById('location').textContent = `Lat: ${lat}, Lon: ${lon}`;
    }, () => {
        document.getElementById('location').textContent = "Ubicación no disponible";
    });
}

// Actualizar cada segundo
setInterval(updateClock, 1000);
updateClock();