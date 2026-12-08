# From Points to Heatmap - Visualizing Spatial Concentrations of Bike Parking Stations in differnet cities using Leaflet.heat

## 1. About this tutorial

In my tutorial, I try to explain the JavaScript plugin Leaflet.heat. This plugin enables the user to extend the functionality of Leaflet
by allowing them to create interactive heatmaps from single data points to get a better visualization. The aim of this tutorial is to
demonstrate how geographical point data can be transformed into a heatmap to visualize spatial concentrations.

As a concrete example, this tutorial focuses on the spatial distribution of bike parking stations in the city of Graz and my
hometown of Darmstadt in Germany. By choosing two different cities, I can also show how easy it is to change visualizations between
different location on the globe and how users can swith between them in a matter of seconds.

The aim of this is to demonstrate, how this tutorial can be applied to different locations and datasets, simply by changing coordinates and 
the amenities in Overpass Turbo.

## 2. Tutorial learning objectives

After following and completing this tutorial, you should be able to:

-Know how to retrieve different data from OSM using Overpass Turbo
-Download and use geographical data in GeoJSON format
-Integrate the Leaflet.heat plugin into a Leaflet web map
-Transform data points into a heatmap relatively easy using this plugin
-Draw conclusions by comparing individual points with a heatmap
-Apply this method to other study areas and data aspects

## 3. Data source

As for the data, this tutorial uses freely available OSM data. This is important to ensure, that every user has access to the data
and can complete this tutorial. The concrete data points were retrieved using Overpass Turbo, a tool that we already learned about in
previos lessons in this class. This tool is used for querying and exporting OSM data.

Here is a short overview of all the aspects of the data: 
-Data source:
-Data retrieval: 
-Data format: 
-Geographical feature: 
-OSM tag: 
-Study areas: 

## 4. Retrieving the data

To retrieve the necessary data, you only need to use this function in Overpass Turbo. To get different citied, you only need to change the
location and the places get name matched with real world places. To other data points than the bike parking stations,
you simply need to choose a different amenity.

Hier die Funktion einfügen.

After running this query you simply need to export the data as a GeoJSOn file and save it on your computer in the correcty folder that you
also access in the HTML script and JavaScript.

## 5. Data preparation

In the JavaScript code, the coordinates of each data point are extracted. GeoJSON stores coordinates in the order of
longitude and latiude but Leaflet expects the coordinates switched, we have to reverse the coordinate order before creating the heatmap.

## 6. Technologies and libraries

The tutorial only uses technologies and libraries that we already learned about in class, other than the Leaflet.heat. The tutorial
follows a simple HTML script that is linked to a JavaScript and a CSS file for the appearance. The data is stored in a GeoJSON file.

## 7. Repository structure

The Repository containing all the needed scripts and data should look something like this:
-data: The retrieved GeoJSON files from the two cities
-index.html
-script.js
-style.css
-README.md

## 8. How to tun the Tutorial

To run this tutorial, you only need a web browser with internet connection and VSCode with the Live Server extension.
You then just simply follow the Tutorial by executing all the steps that I explained like retrieving the data, storing it 
accordingly, changing the parameters in the script where it is necessary and the opening the script with Live Server to get the
visual results. After making changes like changing the location, you simply need to save the project again and a different City (in this
example Darmstadt) will be displayed on the website.

## 9. Limitations

There are several limitations that should be considered when interpreting the heatmap.

For example, OSM is a open source and publicly maintained database, meaning that the data may be incomplete and that data points
that exist in Real Life might be missing. Furthermore, each point included contributed equally to the heatmap even though it might
be possible that for some points, in this example, more that one bike parking station might be present, they are just not displayed in the
dataset corectly.
The choice of radius, blur, zoom etc. also influence the visual appearance and interpretation of the heatmap.

Therefore the heatmap and this tutorial should be primarily understood as a tool for exploring and visualizing spatial patterns.
