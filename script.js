const predictions = [
    "В 2027 году тебя ждёт нереальный фарт во всех начинаниях!",
    "Официально: статус «Легенда Globus_91» на весь 2027 год!",
    "Дед Мороз одобрил твоё желание. Жди подгон уже в январе!",
    "2027 год принесёт тебе тонну контента, денег и ноль тильта!",
    "Твоя карма очищена! В новом году всё пойдёт строго по плану.",
    "Секретный бафф: +100 к удаче и иммунитет от плохих новостей!"
];

for (let i = 0; i < 35; i++) {
    const snow = document.createElement('div');
    snow.className = 'snowflake';
    snow.textContent = '❄';
    snow.style.left = Math.random() * 100 + 'vw';
    snow.style.animationDuration = (Math.random() * 3 + 3) + 's';
    snow.style.opacity = Math.random();
    snow.style.fontSize = (Math.random() * 12 + 10) + 'px';
    document.body.appendChild(snow);
}

document.getElementById('santaForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('username').value;
    const wish = document.getElementById('wish').value;
    const randomPrediction = predictions[Math.floor(Math.random() * predictions.length)];

    generateCard(name, wish, randomPrediction);
    
    document.getElementById('form-section').style.display = 'none';
    document.getElementById('result-section').style.display = 'block';
});

function generateCard(name, wish, prediction) {
    const canvas = document.getElementById('cardCanvas');
    const ctx = canvas.getContext('2d');

    const grad = ctx.createLinearGradient(0, 0, 800, 500);
    grad.addColorStop(0, '#14213d');
    grad.addColorStop(1, '#000000');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 800, 500);

    ctx.strokeStyle = '#f4a261';
    ctx.lineWidth = 6;
    ctx.strokeRect(20, 20, 760, 460);

    ctx.fillStyle = '#e63946';
    ctx.font = 'bold 28px sans-serif';
    ctx.fillText('КАНЦЕЛЯРИЯ ДЕДА МОРОЗА • GLOBUS_91', 50, 75);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText(`Отправитель: ${name}`, 50, 130);

    ctx.fillStyle = '#b8c4d9';
    ctx.font = 'italic 20px sans-serif';
    const shortWish = wish.length > 52 ? wish.substring(0, 52) + '...' : wish;
    ctx.fillText(`«${shortWish}»`, 50, 180);

    ctx.fillStyle = 'rgba(244, 162, 97, 0.15)';
    ctx.fillRect(50, 220, 700, 130);
    ctx.fillStyle = '#f4a261';
    ctx.font = 'bold 18px sans-serif';
    ctx.fillText('🔮 ВЕРДИКТ НА 2027 ГОД:', 70, 255);
    
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText(prediction, 70, 300);

    ctx.beginPath();
    ctx.arc(670, 410, 50, 0, 2 * Math.PI);
    ctx.strokeStyle = '#2a9d8f';
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.fillStyle = '#2a9d8f';
    ctx.font = 'bold 14px sans-serif';
    ctx.fillText('ОДОБРЕНО', 630, 405);
    ctx.fillText('2027', 652, 425);

    ctx.fillStyle = '#718096';
    ctx.font = '16px sans-serif';
    ctx.fillText('https://vk.com • Сообщество Globus_91', 50, 430);
}

document.getElementById('downloadBtn').addEventListener('click', function() {
    const canvas = document.getElementById('cardCanvas');
    const link = document.createElement('a');
    link.download = 'pismo-globus91.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
});
