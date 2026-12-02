Papa.parse("vgsales.csv", {
    download: true,
    header: true,
    dynamicTyping: true,

    complete: function(results) {

        const games = results.data.filter(game => game.Name);

        // Total number of games
        const totalGames = games.length;

        // Total global sales (millions)
        const totalSales = games.reduce((sum, game) => {
            return sum + (game.Global_Sales || 0);
        }, 0);

        // Number of unique genres
        const genres = new Set(games.map(game => game.Genre));
// Calculate global sales by genre
const genreSales = {};

games.forEach(game => {
if (game.Genre && game.Global_Sales) {
if (!genreSales[game.Genre]) {
genreSales[game.Genre] = 0;
}

genreSales[game.Genre] += game.Global_Sales;
}
});

const sortedGenres = Object.entries(genreSales)
    .sort((a, b) => b[1] - a[1]);

console.log("Sales by genre:", sortedGenres);
// Calculate global sales by year
const yearlySales = {};

games.forEach(game => {
    if (game.Year && game.Global_Sales) {
        if (!yearlySales[game.Year]) {
            yearlySales[game.Year] = 0;
        }

        yearlySales[game.Year] += game.Global_Sales;
    }
});

// Calculate global sales by platform
const platformSales = {};

games.forEach(game => {
    if (game.Platform && game.Global_Sales) {
        if (!platformSales[game.Platform]) {
            platformSales[game.Platform] = 0;
        }

        platformSales[game.Platform] += game.Global_Sales;
    }
});

// Get the top 10 platforms
const sortedPlatforms = Object.entries(platformSales)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10);
// Create platform sales chart
const platformCanvas = document.getElementById("platformChart");

new Chart(platformCanvas, {
    type: "bar",

    data: {
        labels: sortedPlatforms.map(platform => platform[0]),

        datasets: [{
            label: "Global Sales (Millions)",
            data: sortedPlatforms.map(platform => platform[1]),
            backgroundColor: sortedPlatforms.map((platform, index) =>
    index === 0 ? "#f97316" : "#2563eb"
),
            borderRadius: 5
        }]
    },

    options: {
        indexAxis: "y",
        responsive: true,
        maintainAspectRatio: false,

        plugins: {
            legend: {
                display: false
            },
            title: {
                display: true,
                text: "Top 10 Gaming Platforms by Global Sales",
                font: {
                    size: 18
                }
            },
            tooltip: {
                callbacks: {
                    label: function(context) {
                        return context.parsed.x.toFixed(2) + " million units";
                    }
                }
            }
        },

        scales: {
            x: {
                beginAtZero: true,
                title: {
                    display: true,
                    text: "Global Sales (Millions)"
                }
            },
            y: {
                title: {
                    display: true,
                    text: "Gaming Platform"
                }
            }
        }
    }
});

// Sort years chronologically
const sortedYears = Object.entries(yearlySales)
    .sort((a, b) => Number(a[0]) - Number(b[0]));

console.log("Sales by year:", sortedYears);
// Draw annual sales using HTML Canvas
const canvas = document.getElementById("yearChart");
const ctx = canvas.getContext("2d");

const width = canvas.width;
const height = canvas.height;

const padding = 70;

const maxYearSales = Math.max(...sortedYears.map(year => year[1]));
const minYear = Number(sortedYears[0][0]);
const maxYear = Number(sortedYears[sortedYears.length - 1][0]);

// Clear canvas
ctx.clearRect(0, 0, width, height);

// Draw axes
ctx.beginPath();
ctx.moveTo(padding, padding);
ctx.lineTo(padding, height - padding);
ctx.lineTo(width - padding, height - padding);
ctx.strokeStyle = "#333";
ctx.stroke();

// Draw sales line
ctx.beginPath();

sortedYears.forEach((year, index) => {

    const x = padding +
        (index / (sortedYears.length - 1)) * (width - 2 * padding);

    const y = height - padding -
        (year[1] / maxYearSales) * (height - 2 * padding);

    if (index === 0) {
        ctx.moveTo(x, y);
    } else {
        ctx.lineTo(x, y);
    }
});

ctx.strokeStyle = "#2563eb";
ctx.lineWidth = 3;
ctx.stroke();

// Draw chart title
ctx.fillStyle = "#222";
ctx.font = "18px Arial";
ctx.fillText("Annual Global Video Game Sales", padding, 30);

// Draw axis labels
ctx.font = "12px Arial";
ctx.fillText("Year", width / 2, height - 15);

ctx.save();
ctx.translate(20, height / 2);
ctx.rotate(-Math.PI / 2);
ctx.fillText("Global Sales (Millions)", 0, 0);
ctx.restore();

// Draw first and last year labels
// Draw Y-axis labels and horizontal gridlines
ctx.font = "12px Arial";
ctx.textAlign = "right";

for (let i = 0; i <= 5; i++) {

    const value = (maxYearSales / 5) * i;

    const y = height - padding -
        (i / 5) * (height - 2 * padding);

    // Gridline
    ctx.beginPath();
    ctx.moveTo(padding, y);
    ctx.lineTo(width - padding, y);
    ctx.strokeStyle = "#dddddd";
    ctx.lineWidth = 1;
    ctx.stroke();

    // Sales value
    ctx.fillStyle = "#333";
    ctx.fillText(value.toFixed(0), padding - 10, y + 4);
}

// Draw X-axis year labels
ctx.textAlign = "center";

const yearSteps = 6;

for (let i = 0; i <= yearSteps; i++) {

    const yearIndex = Math.round(
        (i / yearSteps) * (sortedYears.length - 1)
    );

    const x = padding +
        (yearIndex / (sortedYears.length - 1)) *
        (width - 2 * padding);

    ctx.fillStyle = "#333";

    ctx.fillText(
        sortedYears[yearIndex][0],
        x,
        height - padding + 22
    );
}
// Create SVG bar chart
const svg = document.getElementById("salesChart");

const barHeight = 30;
const gap = 12;
const labelWidth = 110;
const chartWidth = 900;

const maxSales = sortedGenres[0][1];

sortedGenres.forEach((genre, index) => {

    const y = index * (barHeight + gap);
    const barWidth = (genre[1] / maxSales) * 600;

    // Genre label
    const label = document.createElementNS(
        "http://www.w3.org/2000/svg", "text"
    );

    label.setAttribute("x", 0);
    label.setAttribute("y", y + 20);
    label.textContent = genre[0];

    // Bar
    const rect = document.createElementNS(
        "http://www.w3.org/2000/svg", "rect"
    );

    rect.setAttribute("x", labelWidth);
    rect.setAttribute("y", y);
    rect.setAttribute("width", barWidth);
    rect.setAttribute("height", barHeight);
    rect.setAttribute("fill", index === 0 ? "#f97316" : "#2563eb");
    rect.setAttribute("rx", 4);

    // Sales value
    const value = document.createElementNS(
        "http://www.w3.org/2000/svg", "text"
    );

    value.setAttribute("x", labelWidth + barWidth + 8);
    value.setAttribute("y", y + 20);
    value.textContent = genre[1].toFixed(1) + "M";

    svg.appendChild(label);
    svg.appendChild(rect);
    svg.appendChild(value);
});

svg.setAttribute("height", sortedGenres.length * (barHeight + gap));
        // Display statistics
        document.getElementById("totalGames").textContent =
            totalGames.toLocaleString();

        document.getElementById("totalSales").textContent =
            totalSales.toLocaleString(undefined, {
                maximumFractionDigits: 1
            }) + "M";

        document.getElementById("totalGenres").textContent =
            genres.size;
    }
});