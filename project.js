let chart;

// 💧 Calculator
function calculate() {
    let area = document.getElementById("area").value;
    let kc = document.getElementById("crop").value;
    let et = document.getElementById("et").value;

    if(area === "" || et === "") {
        document.getElementById("output").innerHTML = "⚠️ Fill all fields";
        return;
    }

    let water = area * kc * et * 10;

    document.getElementById("output").innerHTML =
        "Water Need: " + water.toFixed(2) + " m³/day";

    drawChart(water);
}

// 📊 Graph
function drawChart(water) {
    let ctx = document.getElementById("chart");

    if(chart) chart.destroy();

    chart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ["Water Requirement"],
            datasets: [{
                label: "m³/day",
                data: [water]
            }]
        }
    });
}

// 🌦️ Weather API
function getWeather() {
    let city = document.getElementById("city").value;
    let apiKey = "YOUR_API_KEY";

    fetch('https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric')
    then(res => res.json())
    .then(data => {
        document.getElementById("weather").innerHTML =
            "🌡️ Temp: " + data.main.temp + "°C<br>" +
            "💧 Humidity: " + data.main.humidity + "%<br>" +
            "🌥️ Condition: " + data.weather[0].main;
    })
    .catch(() => {
        document.getElementById("weather").innerHTML = "City not found!";
    });
}

// 🌾 Crop DB
const crops = {
    rice: {
        name: "Rice",
        water: "1200-1500 mm",
        soil: "Clay soil",
        season: "Kharif",
        tip: "Needs standing water"
    },
    wheat: {
        name: "Wheat",
        water: "450-650 mm",
        soil: "Loamy soil",
        season: "Rabi",
        tip: "Avoid waterlogging"
    },
    maize: {
        name: "Maize",
        water: "500-800 mm",
        soil: "Well-drained soil",
        season: "All season",
        tip: "Moderate irrigation"
    }
};

function showCrop() {
    let selected = document.getElementById("cropSelect").value;
    let crop = crops[selected];

    document.getElementById("cropInfo").innerHTML =
        `<h4>${crop.name}</h4>
        <p>💧 Water: ${crop.water}</p>
        <p>🌱 Soil: ${crop.soil}</p>
        <p>📅 Season: ${crop.season}</p>
        <p>👉 Tip: ${crop.tip}</p>`;
}

// 💬 Comment System
window.onload = function() {
    displayComments();
};

function addComment() {
    let name = document.getElementById("name").value;
    let comment = document.getElementById("comment").value;

    if(name === "" || comment === "") {
        alert("Fill all fields");
        return;
    }

    let comments = JSON.parse(localStorage.getItem("comments")) || [];

    comments.push({name, comment});

    localStorage.setItem("comments", JSON.stringify(comments));

    document.getElementById("name").value = "";
    document.getElementById("comment").value = "";

    displayComments();
}

function displayComments() {
    let comments = JSON.parse(localStorage.getItem("comments")) || [];

    let output = "<h4>All Feedback:</h4>";

    comments.forEach(c => {
        output += `
        <div style="border-bottom:1px solid #ccc; margin-top:10px;">
            <b>${c.name}</b>
            <p>${c.comment}</p>
        </div>`;
    });

    document.getElementById("commentList").innerHTML = output;
}