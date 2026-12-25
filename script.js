const ADMIN_PASSWORD = "91";

let posts = JSON.parse(localStorage.getItem('globus_xf_ny_posts')) || [
    {
        id: 1,
        title: "Запуск новогоднего форума Globus_91!",
        tag: "Важно",
        date: "Сегодня в 17:20",
        author: "Модератор",
        text: "Добро пожаловать на праздничный портал! Пишите письмо Деду Морозу, скачивайте именную открытку и прикрепляйте её в комментарии под постом в ВК."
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

const savedExtraLess = localStorage.getItem('globus_extra_less') || "";
document.getElementById('extra-less-style').textContent = savedExtraLess;
document.getElementById('extraLessInput').value = savedExtraLess;

const snowSymbols = ['❄', '❅', '❆', '✨'];
for (let i = 0; i < 38; i++) {
    const snow = document.createElement('div');
    snow.className = 'snowflake';
    snow.textContent = snowSymbols[Math.floor(Math.random() * snowSymbols.length)];
    snow.style.left = Math.random() * 100 + 'vw';
    snow.style.animationDuration = (Math.random() * 4 + 4) + 's';
    snow.style.opacity = Math.random() * 0.8 + 0.2;
    snow.style.fontSize = (Math.random() * 13 + 10) + 'px';
    document.body.appendChild(snow);
}

function renderPosts() {
    const list = document.getElementById('postsList');
    list.innerHTML = '';

    document.getElementById('nodePostCount').textContent = posts.length;
    document.getElementById('statThreads').textContent = posts.length;

    posts.forEach(post => {
        let labelClass = 'label label--green';
        if (post.tag === 'Важно') labelClass = 'label label--red';
        if (post.tag === 'Конкурс') labelClass = 'label label--gold';

        const div = document.createElement('div');
        div.className = 'thread-item';
        div.innerHTML = `
            <div class="avatar">🎅</div>
            <div class="thread-body">
                <div class="thread-title">
                    <span class="${labelClass}">${post.tag}</span>
                    <span>${post.title}</span>
                </div>
                <div class="thread-text">${post.text}</div>
                <div class="thread-meta">
                    <span>${post.author}</span>
                    <span class="userBanner">Команда форума</span>
                    <span>• ${post.date}</span>
                    ${isAdmin ? `<button class="button button--sm button--danger" onclick="deletePost(${post.id})">Удалить</button>` : ''}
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
    const pass = prompt("Введите пароль AdminCP:");
    if (pass === ADMIN_PASSWORD) {
        isAdmin = true;
        document.getElementById('admin-panel').style.display = 'block';
        renderPosts();
    } else if (pass !== null) {
        alert("Неверный пароль!");
    }
});

document.getElementById('closeAdminBtn').addEventListener('click', function() {
    document.getElementById('admin-panel').style.display = 'none';
});

document.getElementById('btnTabPost').addEventListener('click', function() {
    this.classList.add('active');
    document.getElementById('btnTabExtra').classList.remove('active');
    document.getElementById('tab-post').style.display = 'block';
    document.getElementById('tab-extra').style.display = 'none';
});

document.getElementById('btnTabExtra').addEventListener('click', function() {
    this.classList.add('active');
    document.getElementById('btnTabPost').classList.remove('active');
    document.getElementById('tab-extra').style.display = 'block';
    document.getElementById('tab-post').style.display = 'none';
});

document.getElementById('saveExtraBtn').addEventListener('click', function() {
    const cssCode = document.getElementById('extraLessInput').value;
    localStorage.setItem('globus_extra_less', cssCode);
    document.getElementById('extra-less-style').textContent = cssCode;
    alert("Шаблон extra.less сохранён и применён!");
});

document.getElementById('resetExtraBtn').addEventListener('click', function() {
    localStorage.removeItem('globus_extra_less');
    document.getElementById('extraLessInput').value = "";
    document.getElementById('extra-less-style').textContent = "";
    alert("Стили extra.less сброшены.");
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

    localStorage.setItem('globus_xf_ny_posts', JSON.stringify(posts));
    renderPosts();
    this.reset();
});

function deletePost(id) {
    posts = posts.filter(p => p.id !== id);
    localStorage.setItem('globus_xf_ny_posts', JSON.stringify(posts));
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
    grad.addColorStop(0, '#17233b');
    grad.addColorStop(1, '#070a10');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 800, 500);

    ctx.strokeStyle = '#ffd700';
    ctx.lineWidth = 6;
    ctx.strokeRect(20, 20, 760, 460);

    ctx.strokeStyle = '#dc2626';
    ctx.lineWidth = 2;
    ctx.strokeRect(30, 30, 740, 440);

    ctx.fillStyle = '#ffd700';
    ctx.font = 'bold 25px sans-serif';
    ctx.fillText('🎄 НОВОГОДНЯЯ ПОЧТА • GLOBUS_91', 50, 78);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText(`Отправитель: ${name}`, 50, 132);

    ctx.fillStyle = '#cbd5e1';
    ctx.font = 'italic 20px sans-serif';
    const shortWish = wish.length > 52 ? wish.substring(0, 52) + '...' : wish;
    ctx.fillText(`«${shortWish}»`, 50, 182);

    ctx.fillStyle = 'rgba(220, 38, 38, 0.22)';
    ctx.fillRect(50, 220, 700, 130);
    ctx.strokeStyle = 'rgba(255, 215, 0, 0.5)';
    ctx.strokeRect(50, 220, 700, 130);

    ctx.fillStyle = '#ffd700';
    ctx.font = 'bold 18px sans-serif';
    ctx.fillText('✨ ПРЕДСКАЗАНИЕ ДЕДА МОРОЗА НА 2027:', 70, 255);
    
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText(prediction, 70, 302);

    ctx.beginPath();
    ctx.arc(670, 410, 48, 0, 2 * Math.PI);
    ctx.strokeStyle = '#4ade80';
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.fillStyle = '#4ade80';
    ctx.font = 'bold 14px sans-serif';
    ctx.fillText('ОДОБРЕНО', 631, 405);
    ctx.fillText('2027', 653, 425);

    ctx.fillStyle = '#94a3b8';
    ctx.font = '16px sans-serif';
    ctx.fillText('С Новым 2027 Годом! • Globus_91', 50, 430);
}

document.getElementById('downloadBtn').addEventListener('click', function() {
    const canvas = document.getElementById('cardCanvas');
    const link = document.createElement('a');
    link.download = 'pismo-globus91-2027.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
});

renderPosts();
