// Initialize map (Pune)
var map = L.map('map').setView([18.5204, 73.8567], 12);

// Tile layer
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap'
}).addTo(map);

// Sample zones (Pune)
var zones = [
    { name: "Swargate", coords: [18.5018, 73.8636], radius: 500, risk: "high" },
    { name: "Hinjewadi", coords: [18.5912, 73.7389], radius: 500, risk: "low" }
];

// Draw zones
zones.forEach(zone => {
    var color = zone.risk === "high" ? "red" : "green";

    L.circle(zone.coords, {
        color: color,
        fillColor: color,
        fillOpacity: 0.4,
        radius: zone.radius
    }).addTo(map).bindPopup(zone.name);
});

// Live location
navigator.geolocation.watchPosition(position => {
    var lat = position.coords.latitude;
    var lng = position.coords.longitude;

    var userLocation = L.latLng(lat, lng);

    L.marker(userLocation).addTo(map)
        .bindPopup("You are here").openPopup();

    checkDanger(userLocation);
});

// Check if inside danger zone
function checkDanger(userLocation) {
    zones.forEach(zone => {
        var zoneCenter = L.latLng(zone.coords[0], zone.coords[1]);

        var distance = userLocation.distanceTo(zoneCenter);

        if (distance < zone.radius && zone.risk === "high") {
            document.getElementById("alertBox").style.display = "block";
        }
    });
}