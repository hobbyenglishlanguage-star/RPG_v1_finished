let questDone = false;
let equipment = "Немає";
let inventory = [];
let level = 1;
let power = 10;
let enemyHp = 50;
let coins = 0;

// Завантаження збереження
let save = JSON.parse(localStorage.getItem("rpgSave"));

if (save) {
    level = save.level;
    power = save.power;
    coins = save.coins;

    document.getElementById("level").innerHTML = level;
    document.getElementById("power").innerHTML = power;
    document.getElementById("coins").innerHTML = coins;
}

function attack() {

    enemyHp = enemyHp - power;

    document.getElementById("enemyHp").innerHTML = enemyHp;

    document.getElementById("message").innerHTML =
        "⚔️ Ти атакував ворога!";

    if (enemyHp <= 0) {

        level++;
        coins = coins + 10;

        let items = [
    "🗡️ Старий меч",
    "🛡️ Щит лицаря",
    "💎 Кристал сили",
    "✨ Магічний артефакт"
];

let newItem = items[Math.floor(Math.random() * items.length)];

inventory.push(newItem);

document.getElementById("inventory").innerHTML =
inventory.join("<br>");

        document.getElementById("level").innerHTML = level;
        document.getElementById("coins").innerHTML = coins;

        document.getElementById("message").innerHTML =
        "🎉 Перемога! +10 🪙 монет і новий рівень!";

        enemyHp = 50;

        document.getElementById("enemyHp").innerHTML = enemyHp;
    }
}
function equip() {

    if (inventory.length > 0) {

        let item = inventory[0];

        equipment = item;

        power = power + 5;

        document.getElementById("power").innerHTML = power;

        document.getElementById("equipment").innerHTML =
        "⚔️ " + equipment + " (+5 сили)";

        document.getElementById("message").innerHTML =
        "✨ Предмет екіпіровано!";
    }

    else {

        document.getElementById("message").innerHTML =
        "🎒 Інвентар порожній!";
    }
}
function completeQuest() {

    if (questDone === false) {

        coins = coins + 50;

        document.getElementById("coins").innerHTML = coins;

        document.getElementById("quest").innerHTML =
        "✅ Квест виконано! Нагорода: +50 🪙";

        document.getElementById("message").innerHTML =
        "🎉 Ти отримав нагороду!";

        questDone = true;
    }

    else {

        document.getElementById("message").innerHTML =
        "Квест уже виконаний!";
    }
}

function saveGame() {

    let save = {
        level: level,
        power: power,
        coins: coins
    };

    localStorage.setItem(
        "rpgSave",
        JSON.stringify(save)
    );

    document.getElementById("message").innerHTML =
    "💾 Гру збережено!";
}

function openChest() {

    let rewards = [
    "⚪ Звичайний меч",
    "🔵 Рідкісний кристал",
    "🟣 Епічний щит",
    "🟡 Легендарний артефакт"
    ];

    let reward = rewards[Math.floor(Math.random() * rewards.length)];

    document.getElementById("chest").innerHTML =
    "🎉 Ти отримав: " + reward;

    inventory.push(reward);
    if (reward.includes("меч")) {
    power = power + 5;
    document.getElementById("power").innerHTML = power;
}

if (reward.includes("щит")) {
    heroHp = heroHp + 3;
    document.getElementById("hp").innerHTML = heroHp;
}

if (reward.includes("кристал")) {
    coins = coins + 10;
    document.getElementById("coins").innerHTML = coins;
}

if (reward.includes("артефакт")) {
    power = power + 10;
    document.getElementById("power").innerHTML = power;
}
    document.getElementById("inventory").innerHTML =
    inventory.join("<br>");


    if (reward.includes("монет")) {
        coins = coins + 20;
        document.getElementById("coins").innerHTML = coins;
    }

    if (reward.includes("сили")) {
        power = power + 5;
        document.getElementById("power").innerHTML = power;
    }
}
function telegramLogin() {

    let username = prompt(
        "Введи свій Telegram username:"
    );

    if (username) {

        document.getElementById("telegramUser").innerHTML =
        "👤 Гравець: @" + username;

        document.getElementById("message").innerHTML =
        "✅ Авторизація успішна!";
    }
}
function addQuest() {

    let questText = document.getElementById("newQuest").value;

    if (questText !== "") {

        document.getElementById("quest").innerHTML =
        "🗺️ Завдання: " + questText;

        document.getElementById("adminMessage").innerHTML =
        "✅ Квест додано!";

    } else {

        document.getElementById("adminMessage").innerHTML =
        "❌ Введи назву квесту!";
    }
}
let tg = window.Telegram.WebApp;

tg.expand();

if (tg.initDataUnsafe.user) {

    let user = tg.initDataUnsafe.user;

    document.getElementById("telegramUser").innerHTML =
    "👤 Гравець: " + user.first_name;
}