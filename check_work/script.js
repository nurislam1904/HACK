(function matrix(){
    const c = document.getElementById('matrixCanvas');
    const ctx = c.getContext('2d');
    function resize(){c.width = innerWidth; c.height = innerHeight}
    addEventListener('resize', resize);
    resize();
    const cols = Math.floor(c.width/14);
    const ypos = Array(cols).fill(0);
    function step(){
        ctx.fillStyle = 'rgba(0,0,0,0.05)';
        ctx.fillRect(0,0,c.width,c.height);
        ctx.fillStyle = '#00ff6a';
        ctx.font = '13px monospace';
        for(let i=0;i<ypos.length;i++){
            const text = String.fromCharCode(33 + Math.random()*90);
            const x = i*14;
            ctx.fillText(text, x, ypos[i]*14);
            if(ypos[i]*14 > c.height && Math.random()>0.975) ypos[i]=0; else ypos[i]++;
        }
        requestAnimationFrame(step);
    }
    step();
})();

const hackBtn = document.getElementById('hackBtn');
const fakeBtn = document.getElementById('fakeDataBtn');
const overlay = document.getElementById('overlay');
const logEl = document.getElementById('log');
const progressBar = document.getElementById('progressBar');
const statusText = document.getElementById('statusText');
const closeBtn = document.getElementById('closeBtn');
let running = false;

function appendLog(text, cls){
    const line = document.createElement('div');
    line.textContent = text;
    if(cls) line.classList.add(cls);
    logEl.appendChild(line);
    logEl.parentElement.scrollTop = logEl.parentElement.scrollHeight;
}

function typeLine(text, delay=8){
    return new Promise(resolve=>{
        const line = document.createElement('div');
        logEl.appendChild(line);
        let i=0;
        function tick(){
            if(i<text.length){
                line.textContent += text[i++];
                logEl.parentElement.scrollTop = logEl.parentElement.scrollHeight;
                setTimeout(tick, 8 + Math.random()*delay);
            } else resolve();
        }
        tick();
    });
}

function simulateHack(){
    if(running) return;
    running=true;
    overlay.classList.add('show');
    overlay.setAttribute('aria-hidden','false');
    logEl.innerHTML='';
    statusText.textContent = 'initializing';
    progressBar.style.width = '0%';

    const steps = [
        'Инициализация сессии...',
        'Установка защищённого канала...',
        'Анализ сетевых пакетов...',
        'Сканирование открытых портов...',
        'Перебор слабых ключей...',
        'Получение контрольной точки...',
        'Экспорт криптографических отпечатков...',
        'Установлен форвардинг туннеля',
        'Дамп памяти процесса...',
        'Анализ логов бэкенда...',
        'Поиск конфиденциальных токенов...',
        'Сбор метаданных завершён.'
    ];

    (async ()=>{
        for(let i=0;i<steps.length;i++){
            statusText.textContent = 'running';
            await typeLine('['+new Date().toLocaleTimeString()+'] ' + steps[i]);
            const p = Math.round(((i+1)/steps.length)*100);
            progressBar.style.width = p + '%';
            await new Promise(r=>setTimeout(r, 220 + Math.random()*600));
        }
        await typeLine('['+new Date().toLocaleTimeString()+'] Проверка целостности... OK');
        progressBar.style.width = '100%';
        statusText.textContent = 'complete';
        await new Promise(r=>setTimeout(r, 400));
        await typeLine('\n[ACCESS] — НУРИСЛАМ ПОЛУЧИЛ ДОСТУП К ВАШЕМУ ТЕЛЕФОНУ. Код: ' + Math.floor(100000 + Math.random()*899999));
        running=false;
    })();
}

hackBtn.addEventListener('click', simulateHack);

fakeBtn.addEventListener('click', ()=>{
    appendLog('['+new Date().toLocaleTimeString()+'] Генерация искусственного лога...');
    appendLog('payload: { id: "'+Math.random().toString(36).slice(2,10)+'", status: "ok" }', 'muted');
});

closeBtn.addEventListener('click', ()=>{
    overlay.classList.remove('show');
    overlay.setAttribute('aria-hidden','true');
    statusText.textContent = 'idle';
    progressBar.style.width = '0%';
});

addEventListener('keydown', e=>{
    if(e.key==='Escape'){
        overlay.classList.remove('show');
        overlay.setAttribute('aria-hidden','true');
        statusText.textContent='idle';
        progressBar.style.width='0%';
    }
});

overlay.addEventListener('click', (e)=>{
    if(e.target===overlay){
        overlay.classList.remove('show');
        overlay.setAttribute('aria-hidden','true');
        statusText.textContent='idle';
        progressBar.style.width='0%';
    }
});