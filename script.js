const ADMIN_PASSWORD = "91";

let posts = JSON.parse(localStorage.getItem('globus_xf_posts')) || [
    {
        id: 1,
        title: "Запуск новогоднего интерактива Globus_91!",
        tag: "Важно",
        date: "Сегодня в 17:15",
        author: "Модератор",
        text: "Заполняйте форму выше, забирайте персональную открытку с предсказанием на 2027 год и кидайте её в комментарии под постом в ВК!"
    }
];

const predictions = [
    "В 2027 году тебя ждёт нереальный фарт во всех начинаниях!",
    "Официально: статус «Легенда Globus_91» на весь 2027 год!",
    "Дед Мороз одобрил твоё желание. Жди подгон уже в январе!",
    "2027 год принесёт тебе тонну контента, денег и ноль тильта!",
    "Твоя карма очищена! В новом году всё пойдёт строго по плану.",
    "Секретный бафф: +100 к удаче и иммунитет от плохих новостей!"
];

let isAdmin = false;

function renderPosts() {
    const list = document.getElementById('postsList');
    list.innerHTML = '';

    posts.forEach(post => {
        const prefixClass = post.tag === 'Важно' ? 'xf-prefix xf-prefix-red' : 'xf-prefix';
        const div = document.createElement('div');
        div.className = 'xf-thread';
        div.innerHTML = `
            <div class="xf-avatar">G91</div>
            <div class="xf-thread-content">
                <div class="xf-thread-title">
                    <span class="${prefixClass}">${post.tag}</span>
                    <span>${post.title}</span>
                </div>
                <div class="xf-thread-text">${post.text}</div>
                <div class="xf-thread-meta">
                    <span>${post.author}</span>
                    <span class="xf-staff-badge">Команда форума</span>
                    <span>• ${post.date}</span>
                    ${isAdmin ? `<button class="del-btn" onclick="deletePost(${post.id})">Удалить</button>` : ''}
                </div>
            </div>
        `;
        list.appendChild(div);
    });
}

document.getElementById('openAdminBtn').addEventListener('click', function() {
    if (isAdmin) {
        document.getElementById('admin-panel').style.display = 'block';
        return;
    }
    const pass = prompt("Введите пароль от ПУ Модератора:");
    if (pass === ADMIN_PASSWORD) {
        isAdmin = true;
        document.getElementById('admin-panel').style.display = 'block';
        renderPosts();
    } else if (pass !== null) {
        alert("Доступ запрещён: неверный пароль.");
    }
});

document.getElementById('closeAdminBtn').addEventListener('click', function() {
    document.getElementById('admin-panel').style.display = 'none';
});

document.getElementById('postForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const title = document.getElementById('postTitle').value;
    const tag = document.getElementById('postTag').value;
    const text = document.getElementById('postText').value;
    const now = new Date();
    const timeStr = now.toLocaleDateString('ru-RU') + ' в ' + now.toLocaleTimeString('ru-RU', {hour: '2-digit', minute:'2-digit'});

    posts.unshift({
        id: Date.now(),
        title: title,
        tag: tag,
        date: timeStr,
        author: "Модератор",
        text: text
    });

    localStorage.setItem('globus_xf_posts', JSON.stringify(posts));
    renderPosts();
    this.reset();
});

function deletePost(id) {
    posts = posts.filter(p => p.id !== id);
    localStorage.setItem('globus_xf_posts', JSON.stringify(posts));
    renderPosts();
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
    grad.addColorStop(0, '#1c2128');
    grad.addColorStop(1, '#0d1117');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 800, 500);

    ctx.strokeStyle = '#2b6cb0';
    ctx.lineWidth = 6;
    ctx.strokeRect(20, 20, 760, 460);

    ctx.fillStyle = '#58a6ff';
    ctx.font = 'bold 26px sans-serif';
    ctx.fillText('КАНЦЕЛЯРИЯ ДЕДА МОРОЗА • GLOBUS_91', 50, 75);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText(`Отправитель: ${name}`, 50, 130);

    ctx.fillStyle = '#adbac7';
    ctx.font = 'italic 20px sans-serif';
    const shortWish = wish.length > 52 ? wish.substring(0, 52) + '...' : wish;
    ctx.fillText(`«${shortWish}»`, 50, 180);

    ctx.fillStyle = 'rgba(43, 108, 176, 0.2)';
    ctx.fillRect(50, 220, 700, 130);
    ctx.fillStyle = '#58a6ff';
    ctx.font = 'bold 18px sans-serif';
    ctx.fillText('🔮 ВЕРДИКТ НА 2027 ГОД:', 70, 255);
    
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText(prediction, 70, 300);

    ctx.beginPath();
    ctx.arc(670, 410, 50, 0, 2 * Math.PI);
    ctx.strokeStyle = '#3fb950';
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.fillStyle = '#3fb950';
    ctx.font = 'bold 14px sans-serif';
    ctx.fillText('ОДОБРЕНО', 630, 405);
    ctx.fillText('2027', 652, 425);

    ctx.fillStyle = '#768390';
    ctx.font = '16px sans-serif';
    ctx.fillText('Портал сообщества Globus_91', 50, 430);
}

document.getElementById('downloadBtn').addEventListener('click', function() {
    const canvas = document.getElementById('cardCanvas');
    const link = document.createElement('a');
    link.download = 'pismo-globus91.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
});

renderPosts();
