/* ========================================
1. INITIALIZE THE MAP
======================================== */

// Create the Leaflet map
const map = L.map("mymap");

// Set OpenStreetMap as the tile layer
L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);


/* ========================================
2. PINNED LOCATIONS
======================================== */

// Store all locations in an array
const locations = [

    {
        id: "1",
        name: "Northern Bukidnon State College",
        description: "Educational institution in Manolo Fortich, Bukidnon.",
        lat: 8.3601644,
        lng: 124.8683384,
        zoom: 18,
        color: "#16a34a",
        type: "school"
    },

    {
        id: "2",
        name: "Jollibee Manolo Fortich",
        description: "Jollibee branch in Manolo Fortich, Bukidnon.",
        lat: 8.3674375,
        lng: 124.8654375,
        zoom: 18,
        color: "#dc2626",
        type: "restaurant"
    },

    {
        id: "3",
        name: "Our Lady of Immaculate Conception Parish Church",
        description: "Roman Catholic church.",
        lat: 8.368593888447721,
        lng: 124.86579096119075,
        zoom: 18,
        color: "#2563eb",
        type: "church"
    },

    {
        id: "4",
        name: "home",
        description: "Cornelio's home.",
        lat: 8.372851,
        lng: 124.901774,
        zoom: 18,
        color: "#7c3aed",
        type: "other"
    },

    {
        id: "5",
        name: "7-Eleven",
        description: "Convenience store.",
        lat: 8.374807,
        lng: 124.901745,
        zoom: 18,
        color: "#f59e0b",
        type: "other"
    },

    {
        id: "6",
        name: "Dalirig National High School",
        description: "High school in Dalirig.",
        lat: 8.379733,
        lng: 124.904644,
        zoom: 18,
        color: "#059669",
        type: "school"
    },

    {
        id: "7",
        name: "VERTX Computer Shop",
        description: "Computer shop.",
        lat: 8.361331,
        lng: 124.865608,
        zoom: 18,
        color: "#0891b2",
        type: "other"
    },

    {
        id: "8",
        name: "Manolo Fortich Public Transport Terminal",
        description: "Public transport terminal in Manolo Fortich.",
        lat: 8.366257,
        lng: 124.865148,
        zoom: 18,
        color: "#475569",
        type: "other"
    },

    {
        id: "9",
        name: "Manolo Fortich Public Market",
        description: "Public market in Manolo Fortich.",
        lat: 8.36556226832365,
        lng: 124.86528987989686,
        zoom: 18,
        color: "#ea580c",
        type: "other"
    },

    {
        id: "10",
        name: "Prince Hypermart - Manolo Fortich",
        description: "Hypermarket in Manolo Fortich.",
        lat: 8.36703121442463,
        lng: 124.8671842173374,
        zoom: 18,
        color: "#db2777",
        type: "other"
    },

    {
        id: "11",
        name: "Manolo Fortich Gymnasium",
        description: "Gymnasium in Manolo Fortich.",
        lat: 8.368389404524716,
        lng: 124.86678554591009,
        zoom: 18,
        color: "#ca8a04",
        type: "other"
    },

    {
        id: "12",
        name: "Land Bank of the Philippines",
        description: "Land Bank branch in Manolo Fortich.",
        lat: 8.367439769089765,
        lng: 124.86422477402566,
        zoom: 18,
        color: "#65a30d",
        type: "other"
    },

    {
        id: "13",
        name: "Manolo Fortich Police Station",
        description: "Police station in Manolo Fortich.",
        lat: 8.369440022558301,
        lng: 124.86806902461848,
        zoom: 18,
        color: "#1d4ed8",
        type: "other"
    },

    {
        id: "14",
        name: "Technical Skills & Development Center",
        description: "Technical skills and development center.",
        lat: 8.369577425146138,
        lng: 124.86921628235186,
        zoom: 18,
        color: "#0f766e",
        type: "other"
    },

    {
        id: "15",
        name: "Manolo Fortich Municipal Hall",
        description: "Municipal hall in Manolo Fortich.",
        lat: 8.371734407714097,
        lng: 124.8565380003431,
        zoom: 18,
        color: "#9333ea",
        type: "other"
    },

    {
        id: "16",
        name: "Manolo Fortich Fire Station",
        description: "Fire station in Manolo Fortich.",
        lat: 8.369341529394616,
        lng: 124.86794432521464,
        zoom: 18,
        color: "#be123c",
        type: "fire_station"
    }

];


/* ========================================
3. CUSTOM MARKER ICONS
======================================== */

function createLocationIcon(color) {
    const markerElement = document.createElement("div");
    markerElement.className = "location-marker";
    markerElement.style.backgroundColor = color;

    return L.divIcon({
        className: "",
        html: markerElement,
        iconSize: [25, 25],
        iconAnchor: [12, 12],
        popupAnchor: [0, -12]
    });
}


/* ========================================
4. CREATE MAP MARKERS
======================================== */

// Store marker references
const markers = [];

// Get the dropdown element
const locationDropdown = document.getElementById("locationDropdown");

// Create a marker for every location
locations.forEach(function(location) {

    // Create marker
    const marker = L.marker(
        [location.lat, location.lng],
        {
            icon: createLocationIcon(location.color || "#64748b")
        }
    ).addTo(map);

    // Create popup content
    const popupContent = `
        <div>
            <div class="popup-title">
                ${location.name}
            </div>

            <p>${location.description}</p>

            <small>
                Latitude: ${location.lat}<br>
                Longitude: ${location.lng}
            </small>
        </div>
    `;

    // Attach popup to marker
    marker.bindPopup(popupContent);

    // Save marker and location information
    markers.push({
        marker: marker,
        location: location
    });

    // Add location to dropdown
    const option = document.createElement("option");
    option.value = location.id;
    option.textContent = location.name;
    locationDropdown.appendChild(option);

});


/* ========================================
5. DISPLAY ALL LOCATIONS
======================================== */

// Get all marker coordinates
const locationBounds = L.latLngBounds(
    locations.map(function(location) {
        return [location.lat, location.lng];
    })
);

// Automatically adjust map to show all markers
map.fitBounds(locationBounds, {
    padding: [60, 60],
    maxZoom: 15
});


/* ========================================
6. FUNCTION TO FIND A LOCATION
======================================== */

function findLocation(locationId) {

    // Find selected location
    const selected = markers.find(function(item) {
        return item.location.id === locationId;
    });

    // Stop if location does not exist
    if (!selected) {
        return;
    }

    

    // Get selected location coordinates
    const lat = selected.location.lat;
    const lng = selected.location.lng;
    const zoom = selected.location.zoom;

    // Move map to the selected location
    map.flyTo(
        [lat, lng],
        zoom,
        {
            animate: true,
            duration: 1.5
        }
    );

    // Open the selected marker popup
    selected.marker.openPopup();

}


/* ========================================
7. LOCATION DROPDOWN
======================================== */

// Detect dropdown selection
locationDropdown.addEventListener("change", function() {

    const locationId = this.value;

    // Find and display selected location
    if (locationId !== "") {
        findLocation(locationId);
    }

});


/* ========================================
8. SEARCH PINNED LOCATIONS
======================================== */

// Get search elements
const searchInput = document.getElementById("locationSearch");
const searchResults = document.getElementById("searchResults");
const clearSearch = document.getElementById("clearSearch");

// Search when the user types
searchInput.addEventListener("input", function() {

    // Get search keyword
    const searchText = this.value.toLowerCase().trim();

    // Clear previous results
    searchResults.innerHTML = "";

    // Hide results if input is empty
    if (searchText === "") {
        searchResults.style.display = "none";
        return;
    }

    // Search location names and descriptions
    const filteredLocations = markers.filter(function(item) {

        const name = item.location.name.toLowerCase();
        const description = item.location.description.toLowerCase();

        return (
            name.includes(searchText) ||
            description.includes(searchText)
        );

    });

    // Display message if no location is found
    if (filteredLocations.length === 0) {

        const noResult = document.createElement("div");
        noResult.className = "no-results";
        noResult.textContent = "No pinned location found.";

        searchResults.appendChild(noResult);
        searchResults.style.display = "block";

        return;
    }

    // Display matching locations
    filteredLocations.forEach(function(item) {

        const result = document.createElement("div");
        result.className = "search-result-item";
        result.textContent = item.location.name;

        // Select a search result
        result.addEventListener("click", function() {

            // Zoom to selected location
            findLocation(item.location.id);

            // Update dropdown selection
            locationDropdown.value = item.location.id;

            // Display selected location in search bar
            searchInput.value = item.location.name;

            // Hide search results
            searchResults.style.display = "none";

        });

        searchResults.appendChild(result);

    });

    // Show search results
    searchResults.style.display = "block";

});


/* ========================================
9. CLEAR SEARCH
======================================== */

clearSearch.addEventListener("click", function() {

    // Clear search field
    searchInput.value = "";

    // Hide search results
    searchResults.style.display = "none";

    // Remove previous search results
    searchResults.innerHTML = "";

    // Return focus to search field
    searchInput.focus();

});


/* ========================================
10. HIDE SEARCH RESULTS
======================================== */

// Hide results when clicking outside search area
document.addEventListener("click", function(event) {

    if (!event.target.closest(".search-container")) {
        searchResults.style.display = "none";
    }

});


/* ========================================
11. ZOOM OUT BUTTON
======================================== */

const zoomOutBtn = document.getElementById("zoomOutBtn");

zoomOutBtn.addEventListener("click", function() {

    // Zoom out one level
    map.zoomOut();

});


/* ========================================
12. SHOW ALL LOCATIONS BUTTON
======================================== */

const showAllBtn = document.getElementById("showAllBtn");

showAllBtn.addEventListener("click", function() {

    // Display all pinned locations
    map.fitBounds(locationBounds, {
        padding: [60, 60],
        maxZoom: 15
    });

    // Reset dropdown
    locationDropdown.value = "";

    // Clear search
    searchInput.value = "";
    searchResults.innerHTML = "";
    searchResults.style.display = "none";

    // Clear active project card highlight
    document.querySelectorAll(".project-card[data-location-id]").forEach(function(card) {
        card.classList.remove("active-card");
    });

});


/* ========================================
13. RESPONSIVE MAP
======================================== */

// Refresh map dimensions after page loads
window.addEventListener("load", function() {
    map.invalidateSize();
});

// Refresh map dimensions when window resizes
window.addEventListener("resize", function() {
    map.invalidateSize();
});


/* ========================================
14. PROJECT CARD TO MAP PIN SYNC
======================================== */

const projectCards = document.querySelectorAll(".project-card[data-location-id]");
const mapElement = document.getElementById("mymap");

projectCards.forEach(function(card) {

    card.addEventListener("click", function(event) {

        // Allow links and buttons inside the card to work normally
        if (event.target.closest("a, button")) {
            return;
        }

        const locationId = card.dataset.locationId;
        const matchedItem = markers.find(function(item) {
            return item.location.id === locationId;
        });

        if (!matchedItem) {
            return;
        }

        // Sync dropdown selection
        locationDropdown.value = locationId;

        // Scroll smoothly to the map and fly to the pin
        if (mapElement) {
            mapElement.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        }

        map.invalidateSize();
        findLocation(locationId);

    });

});