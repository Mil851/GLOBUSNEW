const ADMIN_PASSWORD = "91";

let defaultPosts = [
    {
        id: 1,
        title: "🎄 Запустили новогодний сайт Globus_91!",
        tag: "Важное",
        date: "25.12.2026",
        text: "Заполняй письмо Деду Морозу выше, скачивай свою именную открытку и кидай её в комменты под постом в ВК!"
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
let posts = JSON.parse(localStorage.getItem('globus_posts')) || defaultPosts;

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

function renderPosts() {
    const list = document.getElementById('postsList');
    list.innerHTML = '';

    if (posts.length === 0) {
        list.innerHTML = '<p class="subtitle">Пока постов нет.</p>';
        return;
    }

    posts.forEach(post => {
        const div = document.createElement('div');
        div.className = 'post-item';
        div.innerHTML = `
            <div class="post-meta">
                <span class="post-tag">${post.tag}</span>
                <span>${post.date}</span>
            </div>
            <div class="post-title">${post.title}</div>
            <div class="post-body">${post.text}</div>
            ${isAdmin ? `<button class="delete-post-btn" onclick="deletePost(${post.id})">🗑 Удалить пост</button>` : ''}
        `;
        list.appendChild(div);
    });
}

document.getElementById('openAdminBtn').addEventListener('click', function() {
    if (isAdmin) {
        document.getElementById('admin-panel').style.display = 'block';
        return;
    }
    const pass = prompt("Введите пароль модератора:");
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

document.getElementById('postForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const title = document.getElementById('postTitle').value;
    const tag = document.getElementById('postTag').value;
    const text = document.getElementById('postText').value;
    const today = new Date().toLocaleDateString('ru-RU');

    const newPost = {
        id: Date.now(),
        title: title,
        tag: tag,
        date: today,
        text: text
    };

    posts.unshift(newPost);
    localStorage.setItem('globus_posts', JSON.stringify(posts));
    renderPosts();
    this.reset();
});

function deletePost(id) {
    posts = posts.filter(p => p.id !== id);
    localStorage.setItem('globus_posts', JSON.stringify(posts));
    renderPosts();
}

document.getElementById('exportPostsBtn').addEventListener('click', function() {
    const code = "let defaultPosts = " + JSON.stringify(posts, null, 4) + ";";
    navigator.clipboard.writeText(code).then(() => {
        alert("Готово! Код скопирован. Замени блок 'let defaultPosts = [...];' в начале файла script.js на GitHub, чтобы посты увидели все подписчики.");
    });
});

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
    ctx.fillText('vk.com • Сообщество Globus_91', 50, 430);
}

document.getElementById('downloadBtn').addEventListener('click', function() {
    const canvas = document.getElementById('cardCanvas');
    const link = document.createElement('a');
    link.download = 'pismo-globus91.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
});

renderPosts();
