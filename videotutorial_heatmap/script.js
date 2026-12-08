
//Creating of the interactive map
// We create the interactive Leaflet map and setView defines the initial position of the map with the coordinates and 13 as the chosen zoom level
//////////////////////////////////////////////////////////////
const map = L.map("map").setView([49.8730, 8.6525], 13); //Coordinates Graz:47.0707, 15.4395 Coordinates Darmstadt: 49.8730, 8.6525
//////////////////////////////////////////////////////////////
// Here we create a background map using tiles to create a continous map. The link defines where we get those tiles from with the corresponding position
// Attribution gives credits to the geographical provider that are being shown at the bottom right of the map
L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '&copy; OpenStreetMap contributors',
    maxZoom: 19
}).addTo(map);

//Creating of the map layers
// Here we create an empty group of map elements
const pointLayer = L.layerGroup();

// With this function, a heatmap layer using geographical coordinates is being created. The optics of the heatmap are also being defined here.
const heatmap = L.heatLayer([], {
    radius: 25,
    blur: 15,
    maxZoom: 17,
    gradient: {
        0.2: "blue",
        0.4: "cyan",
        0.6: "lime",
        0.8: "yellow",
        1.0: "red"
    }
}).addTo(map);

//Adding the layer control
//This function allows us to switch between different map layers, in my example between the heatmap and the individual points. Null means that no overlay layers are defined
L.control.layers({
    "Heatmap": heatmap,
    "Individual locations": pointLayer
}, null, {
    collapsed: false
}).addTo(map);

//Loading the local GeoJSON dataset: By using fetch, we draw the data that is stored in the corresponding GeoJSON file. This is one of the lines that we need to change depending ot the location.
// If the fetch was succesfull, we get the result as a return. if something went wrong, we get a display of the Error message.
////////////////////////////////////////////////
fetch("data/darmstadt_bicycle_parking.geojson")
///////////////////////////////////////////////////
    .then(response => {
        if (!response.ok) {
            throw new Error("HTTP " + response.status);
        }

        return response.json();
    })
    .then(data => {
        //Extracting the coordinates: here a point variable is created and data.features accesses the list of geographical features contained in the geojson dataset
        const points = data.features

            .filter(feature => feature.geometry?.type === "Point") //This filter only selects points

            .map(feature => [
                feature.geometry.coordinates[1], //We access the Latitude of the point
                feature.geometry.coordinates[0] // And here the Longitude, as Leaflet required the Latitude before the Longitude
            ]);
        //Displaying the individual points
        points.forEach(point => {
            L.circleMarker(point, { //Circular marker is being created with the following attributes
                radius: 4,
                color: "#2166ac",
                fillOpacity: 0.8
            })
            .bindPopup("Bicycle parking facility") //THis appears when you click on a Circular Marker
            .addTo(pointLayer);
        });
        //Creating of the heatmap

        heatmap.setLatLngs(points); //This function replaces the coordinates of the heatmap layer with the extracted coordinates

        //Displaying the number of locations
        //Here we connect the script with the html and change the text displayed inside the html document. The points are returned as coordinate pairs in the point array
        document.getElementById("status").textContent =
            points.length + " bicycle parking locations loaded.";
    })

    .catch(error => { //This is a function that displays an error message on the website, should an erroro occur
        document.getElementById("status").textContent =
            "Error: " + error.message;
    });
