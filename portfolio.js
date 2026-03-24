
const canvas = document.getElementById('wavesCanvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const waveParams = [
    { waveHeight: 20, waveLength: 0.02, speed: 0.05, offset: 0, color: 'rgba(0, 68, 136, 0.5)' },
    { waveHeight: 15, waveLength: 0.015, speed: 0.03, offset: 0, color: 'rgba(0, 51, 102, 0.5)' },
    { waveHeight: 10, waveLength: 0.01, speed: 0.02, offset: 0, color: 'rgba(0, 34, 68, 0.5)' },
];

function drawWaves() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw darker sunset gradient background
    let gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    gradient.addColorStop(0, '#8b0000'); // Dark red
    gradient.addColorStop(0.2, '#ff4500'); // Dark orange
    gradient.addColorStop(0.5, '#ff8c00'); // Darker gold
    gradient.addColorStop(1, '#001f3f'); // Dark blue for night sky

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw each wave layer
    waveParams.forEach(params => {
        ctx.beginPath();
        ctx.moveTo(0, canvas.height / 2);

        for (let i = 0; i < canvas.width; i++) {
            let y = params.waveHeight * Math.sin(i * params.waveLength + params.offset) + canvas.height / 2;
            ctx.lineTo(i, y);
        }

        ctx.lineTo(canvas.width, canvas.height);
        ctx.lineTo(0, canvas.height);
        ctx.closePath();

        ctx.fillStyle = params.color;
        ctx.fill();

        // Update offset for animation
        params.offset += params.speed;
    });

    requestAnimationFrame(drawWaves);
}

drawWaves();

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});
