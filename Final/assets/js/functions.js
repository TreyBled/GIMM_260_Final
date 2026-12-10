// Radar Chart Configuration
RadarChart.defaultConfig.color = function () { };
RadarChart.defaultConfig.radius = 3;
RadarChart.defaultConfig.factorLegend = 0.65; // Adjust legend positioning
RadarChart.defaultConfig.maxValue = 0.4; // Set the maximum value for the radar chart
RadarChart.defaultConfig.levels = 5; // Number of concentric circles
RadarChart.defaultConfig.factor = 0.5; // Adjust scaling of the radar chart

var data = [
  {
    className: "sixteen", // optional can be used for styling
    axes: [
      { axis: "rock", value: 0.285 },
      { axis: "pop", value: 0.265 },
      { axis: "indie", value: 0.204 },
      { axis: "jazz", value: 0.122 },
      { axis: "alt", value: 0.204 },
      { axis: "metal", value: 0.0408 },
      { axis: "folk", value: 0.122 },
    ],
  },
  {
    className: "twentyOne",// optional can be used for styling
    axes: [
      { axis: "rock", value: 0.261 },
      { axis: "pop", value: 0.391 },
      { axis: "indie", value: 0.174 },
      { axis: "jazz", value: 0.043 },
      { axis: "alt", value: 0.13 },
      { axis: "metal", value: 0.043 },
      { axis: "folk", value: 0.043 },
    ],
  },
];

// Radar Chart Initialization
var chart = RadarChart.chart();
var cfg = chart.config(); // Retrieve default configuration
var padding = 20; // Padding for the chart

// Function to Render the Radar Chart
function renderRadarChart() {
  // Get container dimensions
  var container = d3.select(".chart-container");
  var containerWidth = container.node().clientWidth;
  var containerHeight = container.node().clientHeight;
  // Recalculate chart dimensions (keeping it square)
  cfg.w = Math.min(containerWidth, containerHeight) - padding * 2;
  cfg.h = cfg.w; // Make chart square to maintain aspect ratio

  // Clear existing chart (ensure we're only appending the new chart)
  container.selectAll("svg").remove();    

  // Style container for centering
  container.style("display", "flex");
  container.style("justify-content", "center");
  container.style("align-items", "center");

  // Append new SVG
  var svg = container
      .append("svg")
      .attr("width", containerWidth)
      .attr("height", containerHeight);

  // Calculate the necessary transform to center the chart (both vertically and horizontally)
  var offsetX = (containerWidth - cfg.w) / 2;
  var offsetY = ((containerHeight - cfg.h) / 2) - padding * 2;

  // Append radar chart group and center it
  var g = svg
      .append("g")
      .attr("transform", "translate(" + offsetX + "," + offsetY + ")");

  // Draw radar chart with the current config
  chart.config(cfg);
  g.datum(data).call(chart);
}


// Set the content for both radar keys
document.getElementById("radar-key-1-box").innerHTML = 
  "Age Range: 16-20" + "<br>" + "Rock: 28.5%" + "<br>" + "Pop: 26.5%" + "<br>" + "Indie: 20.4%" + "<br>" + "Jazz: 12.2%" + "<br>" + "Alternative: 20.4%" + "<br>" + "Metal: 4.08%" + "<br>" + "Folk: 12.2%";
document.getElementById("radar-key-2-box").innerHTML = 
  "Age Range: 21-25" + "<br>" + "Rock: 26.1%" + "<br>" + "Pop: 39.1%" + "<br>" + "Indie: 17.4%" + "<br>" + "Jazz: 4.3%" + "<br>" + "Alternative: 13%" + "<br>" + "Metal: 4.3%" + "<br>" + "Folk: 4.3%";

// Toggle function for showing/hiding the radar keys
function toggleKey1() {
  var key1 = document.getElementById("radar-key-1-box");
  var key2 = document.getElementById("radar-key-2-box");
  if (key1.style.display === "none") {
    key1.style.display = "block";
    key2.style.display = "none";
  } else {
    key1.style.display = "none";
    key2.style.display = "block";
  }
}

function toggleKey2() {
  var key1 = document.getElementById("radar-key-1-box");
  var key2 = document.getElementById("radar-key-2-box");
  if (key2.style.display === "none") {
    key2.style.display = "block";
    key1.style.display = "none";
  } else {
    key2.style.display = "none";
    key1.style.display = "block";
  }
}

// Add event listeners to the area elements
var areaOneElements = document.getElementsByClassName("area twentyOne");
var areaSixteenElements = document.getElementsByClassName("area sixteen");

// Add click event listeners for all "area twentyOne" elements
for (var i = 0; i < areaOneElements.length; i++) {
  areaOneElements[i].addEventListener("click", toggleKey2);
}

// Add click event listeners for all "area sixteen" elements
for (var i = 0; i < areaSixteenElements.length; i++) {
  areaSixteenElements[i].addEventListener("click", toggleKey1);
}

// Render Chart Initially
renderRadarChart();

// Redraw Radar Chart on Window Resize
window.addEventListener("resize", renderRadarChart);


console.log(data);




// Word cloud data
var myWords = [
  { word: "Rock", size: 21 }, { word: "Pop", size: 22 }, { word: "Indie", size: 14 },
  { word: "Jazz", size: 7 }, { word: "Alternative", size: 14 }, { word: "Metal", size: 6 },
  { word: "Folk", size: 7 }
];
function resizeWords() {
  // Get the dimensions of #my_dataviz using getBoundingClientRect()
  var container = document.getElementById("my_dataviz");
  var width = container.clientWidth; // Fix the incorrect use of `.container`
  var height = container.clientHeight; // Fix the incorrect use of `.container`

  // Clear previous content
  container.innerHTML = "";

  // Append new SVG object to #my_dataviz
  var svg = d3.select("#my_dataviz").append("svg")
    .attr("width", width)
    .attr("height", height)
    .append("g")
    .attr("transform", "translate(" + width / 2 + "," + height / 2 + ")"); // Center the cloud

  // Word cloud layout setup
  var layout = d3.layout.cloud()
    .size([width, height])
    .words(myWords.map(function (d) {
      return { text: d.word, size: d.size };
    }))
    .padding(10) // space between words
    .rotate(function () { return ~~(Math.random() * 2) * 90; }) // random rotation of 0 or 90 degrees
    .fontSize(function (d) { return d.size * 5; }) // scale font size
    .on("end", draw);

  layout.start();

  // Drawing function for the word cloud
  function draw(words) {
    svg.selectAll("text")
      .data(words)
      .enter().append("text")
      .style("font-size", function (d) { return d.size + "px"; })
      .style("fill", "#69b3a2")
      .attr("text-anchor", "middle")
      .style("font-family", "Impact")
      .attr("transform", function (d) {
        return "translate(" + [d.x, d.y] + ")rotate(" + d.rotate + ")";
      })
      .text(function (d) { return d.text; });
  }
}

// Initial word cloud rendering
resizeWords();

// Redraw word cloud on window resize
window.addEventListener("resize", resizeWords);