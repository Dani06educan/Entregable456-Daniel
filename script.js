import { User } from "./User.js";
import { Items } from "./Items.js";
import { itemsData } from "./data.js";
import { missionsData } from "./data.js";
import { Record } from "./Record.js";

let user = null;
let record = [];
function saveUser() {
    localStorage.setItem("dataUser", JSON.stringify(user));
}
function saveRecord() {
    localStorage.setItem("dataRecord", JSON.stringify(record));
}

function loadPlayer() {
    const playerData = JSON.parse(localStorage.getItem("dataUser"));
    user = new User(
        playerData.name,
        playerData.code,
        playerData.age,
        playerData.playerClass
    );
    user.gold = playerData.gold;
    user.missionsCompleted = playerData.missionsCompleted;
    user.inventory = playerData.inventory.map(i => {
        return new Items(
            i.id,
            i.name,
            i.category,
            i.price,
            i.description,
            i.img
        );
    });
    user.createdAt = playerData.createdAt;
}
function loadRecord() {
    const recordData = JSON.parse(localStorage.getItem("dataRecord")) || [];

    record = recordData.map(r => {
        const newRecord = new Record(r.content, r.type);
        newRecord.createdAt = new Date(r.createdAt);
        return newRecord;
    });
}


const buttonsMenu = document.querySelectorAll('.header-menu button');
const sectionView = document.querySelectorAll('.view');
const logout = document.getElementById('logout');

function showView(menu) {
    let header;
    if (menu === "login") {
        header = sectionView[0];
        buttonsMenu.forEach(button => {
            button.hidden = true;
        });
    } else if (menu === "shop") {
        header = sectionView[1];
        buttonsMenu.forEach(button => {
            button.hidden = false;
        });
        showShop();
        showMission(missionsData[0]);
        showRecord();
    } else if (menu === "user") {
        header = sectionView[2];
        buttonsMenu.forEach(button => {
            button.hidden = false;
        });
        playerData();
        showInventory();

    } else if (menu === "help") {
        header = sectionView[3];
        buttonsMenu.forEach(button => {
            button.hidden = false;
        });
    }

    sectionView.forEach(view => {
        if (view === header) {
            view.hidden = false;
        } else {
            view.hidden = true;
        }
    });
}
buttonsMenu.forEach(button => {
    button.addEventListener('click', (event) => {
        const b = event.currentTarget;
        const menu = b.classList[1];
        showView(menu);
    });
});

logout.addEventListener('click', () => {
    localStorage.removeItem("dataUser");
    user = null;
    showView("login");
    //Va a eliminar los datos del local storage
});

const form = document.getElementById('character-form');
const nameInput = document.getElementById('user-name');
const ageInput = document.getElementById('user-age');
const codeInput = document.getElementById('user-code');

const namePattern = /[a-zA-Z]{3}/;
const codePattern = /^ADV-\d{3}[a-z]$/;

const errorName = document.getElementById('name-error');
const errorCode = document.getElementById('code-error');
const errorAge = document.getElementById('age-error');
const errorClass = document.getElementById('class-error');

//---FORMULARIO---
form.addEventListener("submit", (event) => {
    const playerClassInput = document.querySelector('input[name="class"]:checked');
    event.preventDefault();
    let contErrors = 0;

    if (!namePattern.test(nameInput.value)) {
        errorName.textContent = "Nombre incorrecto(Minimo 3 caracteres)";
        contErrors++;
    } else {
        errorName.textContent = "";
    }
    if (!codePattern.test(codeInput.value)) {
        errorCode.textContent = "Codigo incorrecto(ADV- tres numeros y una letra minuscula)";
        contErrors++;
    } else {
        errorCode.textContent = "";
    }
    if (ageInput.value < 18 || ageInput.value > 99 || ageInput.value === null) {
        errorAge.textContent = "Edad incorrecta(Tiene que estar entre 18 y 99)";
        contErrors++;
    } else {
        errorAge.textContent = "";
    }
    if (playerClassInput === null) {
        errorClass.textContent = "Tienes que selecionar una clase";
        contErrors++;
    } else {
        errorClass.textContent = "";
    }
    if (contErrors === 0) {
        const name = nameInput.value.trim();
        const age = ageInput.value;
        const code = codeInput.value;
        const playerClass = playerClassInput.value;
        user = new User(name, code, age, playerClass);
        saveUser();
        alert(`Bienvenido de vuelta ${name}`);
        showView("user");
        form.reset();
    }
});


function playerData() {
    const playerInfo = document.getElementById('player-info');
    playerInfo.replaceChildren();
    let img;
    if (user.playerClass === 'guerrero') {
        img = document.createElement('img');
        img.src = './img/guerrero.png';
    } else if (user.playerClass === 'mago') {
        img = document.createElement('img');
        img.src = './img/mago.png';
    } else if (user.playerClass == 'arquero') {
        img = document.createElement('img');
        img.src = './img/arquero.png';
    }
    playerInfo.append(img);

    const name = document.createElement('p');
    name.textContent = `Nombre: ${user.name}`;
    playerInfo.append(name);

    const code = document.createElement('p');
    code.textContent = `Codigo: ${user.code}`;
    playerInfo.append(code);

    const age = document.createElement('p');
    age.textContent = `Edad: ${user.age}`;
    playerInfo.append(age);

    const playerClass = document.createElement('p');
    playerClass.textContent = `Clase: ${user.playerClass}`;
    playerInfo.append(playerClass);

    const gold = document.createElement('p');
    gold.textContent = `Oro: ${user.gold}`;
    playerInfo.append(gold);

    const inventory = document.createElement('p');
    if (user.inventory.length <= 0) {
        inventory.textContent = `Objetos: Vacio`;
    } else {
        inventory.textContent = `Objetos: ${user.inventory.length}`;
    }
    playerInfo.append(inventory);

    const missionsCompleted = document.createElement('p');
    missionsCompleted.textContent = `Misiones completadas: ${user.missionsCompleted}`;
    playerInfo.append(missionsCompleted);

    const creationDate = document.createElement('p');
    creationDate.textContent = `Fecha de creacion: ${user.formattedDate()}`;
    playerInfo.append(creationDate);
}


function showInventory() {
    const inventory = document.getElementById('inventory-list');
    inventory.replaceChildren();

    if (user.inventory.length <= 0) {
        const empty = document.createElement('p');
        empty.textContent = "Todavia no has comprado ningun item";
        inventory.append(empty);
    } else {
        drawList(inventory, user.inventory, "sell");
    }
    const valueInventory = document.getElementById('inventory-value');
    valueInventory.replaceChildren();
    valueInventory.textContent = `El precio de venta del inventario es de ${user.inventoryPrice()}€`;
}
function showShop() {
    const list = document.getElementById('shop-list');
    list.innerHTML = "";
    drawList(list, itemsData, "buy");

}

function drawList(draw, element, action) {
    element.forEach(item => {
        const li = document.createElement('li');

        const name = document.createElement('h3');
        name.textContent = item.name;

        const desc = document.createElement('p');
        desc.textContent = item.description;

        let price = "";

        if (action === "sell") {
            price = document.createElement('p');
            price.textContent = `Precio de venta: ${item.halfPrice()}€`;
        } else {
            price = document.createElement('p');
            price.textContent = `Comprar: ${item.price}€`;
        }


        const img = document.createElement('img');
        img.src = item.img;

        const btn = document.createElement('button');
        let accept;
        if (action === "sell") {
            btn.textContent = "Vender";
            btn.addEventListener('click', () => {
                accept = confirm('Estas seguro de que quieres vender este objeto');
                if (!accept) {
                    return;
                } else {
                    user.sellItem(item.id);
                    li.innerHTML = "";
                    saveUser();
                    const recordSell = new Record(`Has vendido el objeto: ${item.name}`, "Negativo");
                    record.push(recordSell);
                    saveRecord();
                    playerData();
                    const valueInventory = document.getElementById('inventory-value');
                    valueInventory.replaceChildren();
                    valueInventory.textContent = `El precio de venta del inventario es de ${user.inventoryPrice()}€`;
                }
            });
        } else {
            btn.textContent = "Comprar";
            btn.addEventListener('click', () => {
                if (user.gold >= item.price) {
                    accept = confirm(`Estas seguro de que quieres comprar el objeto: ${item.name}`);
                    if (!accept) {
                        return;
                    } else {
                        user.buyItem(item);
                        saveUser();
                        const recordBuy = new Record(`Has comprado el objeto: ${item.name}`, "Positivo");
                        record.push(recordBuy);
                        saveRecord();
                        showRecord();
                    }
                } else {
                    alert("No dispones del oro suficiente para comprar el objeto");
                    return;
                }
            });
        }
        li.append(img, name, desc, price, btn);
        draw.append(li);
    });
}

const newMissionBtn = document.getElementById('new-mission-button');
newMissionBtn.addEventListener('click', () => {
    const randomNumber = Math.floor(Math.random() * 5) + 0;
    const mission = missionsData[randomNumber];
    const result = document.getElementById('mission-result');
    result.textContent = "";
    showMission(mission);
});

function showMission(mission) {
    const misionsList = document.getElementById('missions-container');
    misionsList.replaceChildren();
    let result = document.getElementById('mission-result');
    const h3 = document.createElement('h3');
    h3.textContent = mission.title;
    const p = document.createElement('p');
    p.textContent = mission.description;
    const p2 = document.createElement('p');
    p2.textContent = `Recompensa: ${mission.minReward}€ - ${mission.maxReward}€`;
    const p3 = document.createElement('p');
    p3.textContent = `Nivel de dificultad: ${mission.level}`;
    const p4 = document.createElement('p');
    p4.textContent = `Probabilidad de exito: ${mission.success}%`;
    const btn = document.createElement('button');
    btn.textContent = 'Hacer mision';
    btn.disabled = false;
    btn.addEventListener('click', () => {
        const missionReward = mission.doMission();
        if (missionReward !== null) {
            btn.disabled = true;
            result.textContent = 'Mision completada con exito!! HAS GANADO ' + missionReward + '€';
            const recordSuccess = new Record(`Has completado la misión: ${mission.title}`, "Positivo");
            record.push(recordSuccess);
            saveRecord();
            showRecord();
            user.missionsCompleted++;
            user.addGold(missionReward);
            saveUser();
        } else {
            result.textContent = 'No has podido completar la mision :(';
            const recordFail = new Record(`Has fallado la misión: ${mission.title}`, "Negativo");
            record.push(recordFail);
            saveRecord();
            showRecord();

        }
    });
    misionsList.append(h3, p, p2, p3, p4, btn);
}

function showRecord() {
    const recordList = document.getElementById('history-container');
    recordList.replaceChildren();
    if (record.length <= 0) {
        const empty = document.createElement('p');
        empty.textContent = "El historial esta vacio";
        recordList.append(empty);
    } else {
        const recordOrder = record.toSorted((a, b) => b.createdAt - a.createdAt);
        recordOrder.forEach(rec => {
            const li = document.createElement('li');
            const p = document.createElement('p');
            p.textContent = rec.content;
            const p2 = document.createElement('p');
            p2.textContent = rec.formattedDate();
            li.append(p, p2);
            recordList.append(li);
        });
    }
}
const btnDeletRecord = document.getElementById('delete-history-button');
btnDeletRecord.addEventListener('click', () => {
    localStorage.removeItem("dataRecord");
    record = [];
    showRecord();

});
const serchInput = document.getElementById('search-input');
let categoryList = [];

serchInput.addEventListener('input', () => {
    const list = document.getElementById('shop-list');
    list.replaceChildren();
    const text = serchInput.value;
    const serch = categoryList.filter(item => item.name.toLowerCase().startsWith(text.toLowerCase()));
    if (serch.length === 0) {
        const p = document.createElement('p');
        p.textContent = "No se ha encontrado el item en la tienda";
        list.append(p);
    } else {
        drawList(list, serch, "buy");
    }
});

const categoryInput = document.getElementById('category-filter');
categoryInput.addEventListener('change', () => {
    const list = document.getElementById('shop-list');
    list.replaceChildren();
    const value = categoryInput.value;
    if (value === "todo") {
        categoryList = itemsData;
    } else {
        categoryList = itemsData.filter(item => item.category === value.toLowerCase());
    }
    drawList(list, categoryList, "buy");
});
const characterSheet = document.getElementById('character-sheet-button');
const width = 800;
const height = 600;
const left = (screen.width - width) / 2;
const top = (screen.height - height) / 2;


characterSheet.addEventListener('click', () => {
    saveUser();
    window.open(
        'characterSheet.html',
        '_blank',
        `width=${width},height=${height},left=${left},top=${top}`
    );
});


loadPlayer();
loadRecord();
if (user !== null) {
    showView("shop");
} else {
    showView("login");
} 