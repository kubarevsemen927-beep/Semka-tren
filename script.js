// === БАЗА ДАННЫХ ===
const KNOWLEDGE_BASE = {
    "workouts": [
        {"name": "Армейский спецназ: Бицепс", "difficulty": "Экспертный", "equipment": ["Штанга", "Гантели", "Турник"], "exercises": [{"name": "Подъем штанги на бицепс стоя (Cheat Curl)", "sets": 4, "reps": "6-8"}, {"name": "Молотковые сгибания сидя", "sets": 3, "reps": "10-12"}, {"name": "Концентрированный подъем гантели", "sets": 3, "reps": "До отказа"}, {"name": "Подтягивания узким обратным хватом с весом", "sets": 4, "reps": "До отказа"}]},
        {"name": "Титан: Спина-Монстр", "difficulty": "Экспертный", "equipment": ["Штанга", "Тяга верхнего блока", "Горизонтальный блок"], "exercises": [{"name": "Становая тяга классическая", "sets": 4, "reps": "5"}, {"name": "Тяга штанги в наклоне", "sets": 4, "reps": "8"}, {"name": "Подтягивания широким хватом", "sets": 4, "reps": "До отказа"}, {"name": "Пулловер с гантелью", "sets": 3, "reps": "12"}]},
        {"name": "Железная плита: Грудь", "difficulty": "Продвинутый", "equipment": ["Штанга", "Гантели", "Кроссовер"], "exercises": [{"name": "Жим штанги лежа на наклонной", "sets": 4, "reps": "6-8"}, {"name": "Жим гантелей лежа", "sets": 4, "reps": "10"}, {"name": "Отжимания на брусьях с весом", "sets": 3, "reps": "До отказа"}, {"name": "Разводка гантелей лежа", "sets": 3, "reps": "12-15"}]},
        {"name": "Доминирование: Дельты и Трапеции", "difficulty": "Экспертный", "equipment": ["Гантели", "Штанга"], "exercises": [{"name": "Армейский жим штанги стоя", "sets": 4, "reps": "6"}, {"name": "Протяжка штанги к подбородку", "sets": 4, "reps": "8"}, {"name": "Махи гантелями в стороны сидя", "sets": 4, "reps": "15"}, {"name": "Шраги со штангой за спиной", "sets": 4, "reps": "12"}]},
        
        {"name": "Вены Легкий: Пампинг", "difficulty": "Легкий", "equipment": ["Гантели легкие", "Резинки"], "goal": "Накачка крови без боли", "exercises": [{"name": "Сгибания рук 'Молот' (пампинг)", "sets": 3, "reps": "25-30"}, {"name": "Разгибания рук на трицепс в кроссовере", "sets": 3, "reps": "20"}, {"name": "Махи гантелями в стороны", "sets": 3, "reps": "25"}, {"name": "Сжатие эспандера", "sets": 3, "reps": "50"}]},
        {"name": "Вены Средний: Суперсет", "difficulty": "Средний", "equipment": ["Гантели", "Штанга"], "goal": "Максимальное кровенаполнение", "exercises": [{"name": "Французский жим + Отжимания узким хватом (Суперсет)", "sets": 4, "reps": "12+12"}, {"name": "Бицепс на скамье Скотта + Подъемы Зоттмана", "sets": 4, "reps": "10+10"}, {"name": "Дроп-сет приседаний с гантелями", "sets": 1, "reps": "До полного отказа"}]},
        {"name": "Вены Тяжелый: Pain & Veins", "difficulty": "Экстремальный", "equipment": ["Цепи", "Манжеты", "Пол"], "goal": "Экстремальная дефиниция", "exercises": [{"name": "Трицепс: Разгибания с цепями (Strech-reflex)", "sets": 5, "reps": "8"}, {"name": "Брахиалис: Паучьи сгибания до жжения", "sets": 5, "reps": "15"}, {"name": "Икры: Осел с партнером (Drop-set)", "sets": 4, "reps": "До онемения"}, {"name": "Планка с тягой резины ногами", "sets": 3, "reps": "60 сек"}]},

        {"name": "Стиратель: Пресс и Кор", "difficulty": "Продвинутый", "equipment": ["Пол", "Блин от штанги (10кг)"], "exercises": [{"name": "Подъем ног в висе к перекладине", "sets": 4, "reps": "15"}, {"name": "Русские скручивания с блином", "sets": 4, "reps": "20"}, {"name": "Раскладушка (GHD Sit-up) с весом", "sets": 3, "reps": "12"}, {"name": "Планка с передвижением блинов", "sets": 3, "reps": "60 сек"}]},

        {"name": "Вены Экстремальный: Пулевой пояс", "difficulty": "Садистский", "equipment": ["Кабельная тяга", "Гантели", "Машина Смита"], "goal": "Взрыв капилляров за одну тренировку", "exercises": [
            {"name": "Гигант-сет 1 (Трицепс): 1. Разгибания каната вниз, 2. Разгибания из-за головы одной рукой, 3. Алмазные отжимания, 4. Kickback.", "sets": 3, "reps": "Без отдыха между упр., отдых 90 сек."},
            {"name": "Гигант-сет 2 (Бицепс/Предплечья): 1. Сгибания 'Паук' (Scott), 2. Сгибания 'Молот' через колено, 3. Сгибания запястий прямым хватом, 4. Удержание блина пальцами 30 сек.", "sets": 3, "reps": "Без отдыха, отдых 90 сек."}
        ]},
        {"name": "Ноги за 40 минут: Мясорубка", "difficulty": "Выживший", "equipment": ["Штанга", "Жим ногами", "Разгибания сидя"], "goal": [ "Метод Механического дроп-сета (одним рабочим весом)" ], "exercises": [
            {"name": "Фаза 1: Приседания со штангой на спине", "sets": 1, "reps": "Работаем до жесткого отказа в диапазоне 8-10 повторений"},
            {"name": "Фаза 2: Сразу после отказа кладем штангу и идем в Жим ногами тем же весом", "sets": 1, "reps": "До абсолютного отказа (обычно 12-15)"},
            {"name": "Фаза 3: Без паузы садимся в тренажер Разгибания ног", "sets": 1, "reps": "До невыносимого жжения (15-20)"},
            {"name": "Фаза 4: Финальный гвоздь — Ходьба выпадами по залу до падения", "sets": 1, "reps": "До потери сознания (около 30-40 шагов)"}
        ]}
    ],
    "nutrition": [
        {"goal": "Масса", "calories": "3500-4000 ккал", "protein": "2.2г на кг веса", "carbs": "5-7г на кг веса", "fats": "1г на кг веса", "meals": [{"time": "Завтрак", "food": "Овсянка на молоке + 6 яиц + авокадо"}, {"time": "Обед", "food": "Стейк из говядины (300г) + гречка + овощной салат"}, {"time": "Ужин", "food": "Филе лосося + батат + брокколи"}]},
        {"goal": "Сушка", "calories": "2200-2500 ккал", "protein": "2.5г на кг веса", "carbs": "2-3г на кг веса (только сложные)", "fats": "0.8г на кг веса", "meals": [{"time": "Завтрак", "food": "Яичные белки (8 шт) + шпинат + тост"}, {"time": "Обед", "food": "Куриная грудка (250г) + киноа + огурцы"}, {"time": "Ужин", "food": "Белая рыба (хек/минтай) + стручковая фасоль"}]},
        {"goal": "Поддержание", "calories": "2800-3000 ккал", "protein": "1.8г на кг веса", "carbs": "4г на кг веса", "fats": "1г на кг веса", "meals": [{"time": "Завтрак", "food": "Омлет из 4-х яиц + сыр + цельнозерновой хлеб"}, {"time": "Обед", "food": "Индейка тушеная + макароны твердых сортов + овощи"}, {"time": "Ужин", "food": "Творог 5% + мед + орехи"}]},
        {"goal": "Диета Бойца", "calories": "1500-1800 ккал", "protein": "3г на кг веса", "carbs": "0.5г на кг веса", "fats": "0.5г на кг веса", "water": "Дистиллированная вода (резкое сокращение перед взвешиванием)", "meals": [{"time": "Утро", "food": "Рыба на пару + листья салата"}, {"time": "День", "food": "Курица отварная + сельдерей"}, {"time": "Вечер", "food": "Только изолят протеина или яичный белок"}]},
        {"goal": "Русский Стол", "calories": "3200 ккал", "protein": "Высокое качество по низкой цене", "basis": ["Гречка", "Творог 9%", "Курица (субпродукты)", "Капуста квашеная"], "meals": [{"time": "Завтрак", "food": "Гречка с молоком и медом + творог горой"}, {"time": "Обед", "food": "Жареная куриная печень + гречка + соленый огурец"}, {"time": "Ужин", "food": "Вареные яйца + квашеная капуста + кусок сала"}]}
    ]
};

// ЛОГИКА РЕЧИ
let synth = window.speechSynthesis;
function populateVoices() {
    if(synth.getVoices().length > 0){} else { setTimeout(populateVoices, 50); }
}
populateVoices();
synth.onvoiceschanged = populateVoices;

function toggleSpeech() {
    const textToRead = document.getElementById('resultBox').innerText;
    if(textToRead && textToRead !== "Готов выдать новую порцию боли." && textToRead !== "Нажми на любую карту выше, чтобы получить свою программу..."){
        if(synth.speaking){
            synth.cancel();
        } else {
            const utterThis = new SpeechSynthesisUtterance(textToRead);
            const selectedVoice = synth.getVoices().find(v => v.lang === 'ru-RU');
            if(selectedVoice) utterThis.voice = selectedVoice;
            utterThis.rate = 0.9; 
            synth.speak(utterThis);
        }
    }
}

// ОСНОВНАЯ ЛОГИКА РИСОВАНИЯ КАРТОЧЕК
window.onload = function() {
    renderMenu();
    updatePlayButton();
}

function showData(type, title) {
    const box = document.getElementById('resultBox');
    box.innerHTML = `<strong style="color: var(--accent-red); font-size: 1.2rem;">${title}</strong>\n`;

    const w = KNOWLEDGE_BASE.workouts.find(item => item.name === title);
    if (w) {
        let goalInfo = w.goal ? `<em>Специфика: ${Array.isArray(w.goal) ? w.goal.join(', ') : w.goal}</em>\n\n` : '';
        box.innerHTML += `${goalInfo}<em>Инвентарь: ${w.equipment.join(', ')} | Сложность: ${w.difficulty}</em>\n\n`;
        w.exercises.forEach((ex, i) => {
            box.innerHTML += `${i+1}. ${ex.name}\n   Сеты: ${ex.sets} | Повторы: ${ex.reps}\n\n`;
        });
    } else {
        const n = KNOWLEDGE_BASE.nutrition.find(item => item.goal === title);
        if(n){
            if(n.water) box.innerHTML += `💧 Вода: ${n.water}\n`;
            box.innerHTML += `🥩 Белки: ${n.protein}\n🍚 Углеводы: ${n.carbs || n.basis?.join(', ') || 'По плану'}\n🥑 Жиры: ${n.fats}\n⚡ Калории: ${n.calories}\n\n`;
            if(n.basis){
                box.innerHTML += "<strong>Базовые продукты:</strong>\n";
                n.basis.forEach(b => box.innerHTML += `• ${b}\n`);
                box.innerHTML += "\n";
            }
            box.innerHTML += "<strong>Меню дня:</strong>\n";
            n.meals.forEach(meal => {
                box.innerHTML += `\n• <strong>${meal.time}:</strong> ${meal.food}\n`;
            });
        }
    }
    updatePlayButton();
}

function clearOutput() {
    if(synth) synth.cancel();
    document.getElementById('resultBox').innerText = "Готов выдать новую порцию боли.";
    closeGlossary();
    updatePlayButton();
}

function toggleGlossary() {
    const glossaryBox = document.getElementById('glossaryBox');
    glossaryBox.style.display = (glossaryBox.style.display === 'block') ? 'none' : 'block';
}

function renderMenu() {
    const container = document.getElementById('menu-grid');
    
    // Сначала рисуем тренировки
    KNOWLEDGE_BASE.workouts.forEach(item => {
        const card = document.createElement('div');
        card.className = 'card';
        
        let iconClass = 'fa-dumbbell';
        if(item.name.toLowerCase().includes('спина')) iconClass = 'fa-grip-lines';
        if(item.name.toLowerCase().includes('грудь')) iconClass = 'fas fa-dumbbell';
        if(item.name.toLowerCase().includes('дельты')) iconClass = 'fas fa-user-shield';
        if(item.name.toLowerCase().includes('пампинг')) iconClass = 'fas fa-tint';
        if(item.name.toLowerCase().includes('ноги')) iconClass = 'fas fa-shoe-prints pulse-icon';
        if(item.name.toLowerCase().includes('пресс')) iconClass = 'fas fa-fire';

        card.innerHTML = `
            <i class="fas ${iconClass}" style="float: right; color: var(--accent-red);"></i>
            <h3>${item.name}</h3>
            <p><strong>Цель:</strong> ${item.goal || 'Результат'}</p>
            <p><strong>Сложность:</strong> ${item.difficulty}</p>
        `;
        card.onclick = () => showData('workout', item.name);
        container.appendChild(card);
    });

    // Затем питание
    KNOWLEDGE_BASE.nutrition.forEach(item => {
        const card = document.createElement('div');
        card.className = 'card';
        
        let iconClass = 'fas fa-bread-slice';
        if(item.goal === 'Сушка') iconClass = 'fas fa-leaf';
        if(item.goal === 'Поддержание') iconClass = 'fas fa-balance-scale';
        if(item.goal === 'Диета Бойца') iconClass = 'fas fa-boxing-glove';
        if(item.goal === 'Русский Стол') iconClass = 'fas fa-apple-alt';

        card.innerHTML = `
            <i class="fas ${iconClass}" style="float: right; color: ${item.goal === 'Масса' ? 'var(--accent-red)' : item.goal === 'Сушка' ? 'var(--accent-red)' : item.goal === 'Поддержание' ? 'gold' : item.goal === 'Диета Бойца' ? 'silver' : 'brown'};"></i>
            <h3>Режим: ${item.goal.toUpperCase()}</h3>
            <p><strong>Калории:</strong> ${item.calories || item.basis?.join(', ') || 'По плану'}</p>
            <p><strong>Для кого:</strong> ${item['Для кого'] || 'Оптимум'}</p>
        `;
        card.onclick = () => showData('nutrition', item.goal);
        container.appendChild(card);
    });
}

function updatePlayButton(){
    const btn = document.getElementById('speakBtn');
    const text = document.getElementById('resultBox').innerText;
    if(isSpeaking || (text && !text.includes("Нажми") && !text.includes("Готов"))){
        btn.innerHTML = '<i class="fas fa-stop"></i> ⏹ Стоп';
    } else {
        btn.innerHTML = '<i class="fas fa-volume-up"></i> 🔊 Озвучить';
    }
}

function stopSpeech(){ 
    if(synth) synth.cancel(); 
    updatePlayButton(); 
}

function toggleGlossary() {
    const glossaryBox = document.getElementById('glossaryBox');
    glossaryBox.style.display = (glossaryBox.style.display === 'block') ? 'none' : 'block';
}