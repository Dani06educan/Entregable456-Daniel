import { User } from "./User.js";
const buttonsMenu = document.querySelectorAll('.header-menu button');
const sectionView = document.querySelectorAll('.view');
const logout = document.getElementById('logout');
const createUserBtn = document.getElementById('create-button');
let user = null;
//Esta es una primera idea de como va a funcionar la navegacion
//Faltan detallar bastantes cosas, pero es la idea genereal
//La logica en showView se repite bastante y la veo poco optima, asi que tratare de mejorarla, pero por ahora cumple su funcion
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
    } else if (menu === "user") {
        header = sectionView[2];
        buttonsMenu.forEach(button => {
            button.hidden = false;
        });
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

if (localStorage.getItem("dataUser") !== null) {
    showView("shop");
} else {
    showView("login");
}

logout.addEventListener('click', () => {
    localStorage.removeItem("dataUser");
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
    /*  if (!codePattern.test(codeInput.value)) {
        errorCode.textContent = "Codigo incorrecto(ADV- tres numeros y una letra minuscula)";
        contErrors++;
    } else {
        errorCode.textContent = "";
    }  */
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
        const user = new User(name, code, age, playerClass);
        localStorage.setItem("dataUser", JSON.stringify(user));
        alert(`Bienvenido de vuelta ${name}`);

        showView("user");
    }
});
//--MOSTRAR PERFIL PERSONAJE
function loadPlayer() {
    const userData = JSON.parse(localStorage.getItem("dataUser"));
    user = new User(
        userData.name,
        userData.code,
        userData.age,
        userData.playerClass
    )
}

function playerData() {
    loadPlayer();
    const playerInfo = document.getElementById('player-info');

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
    creationDate.textContent = `Fecha de creacion: ${user.createdAt}`;
    playerInfo.append(creationDate);

}
playerData();

function showInventory(){
    loadPlayer();
    const inventory = document.getElementById('inventory-container');

}