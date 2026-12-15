import { User } from "./User.js";
import { Items } from "./Items.js";
let user = null;

function saveUser() {
    localStorage.setItem("dataUser", JSON.stringify(user));
}
/*Me he dado cuenta de que esta manera de cargar al usuario no es la correcta ya que iniciaba un
usuario nuevo con los argumentos que le pasaba del local storage, pero los valores que iniciaba en el
constuctor se ponian por defecto.Encontre esta solucion que por el momento me funciona.
*/
function loadPlayer() {
    const data = localStorage.getItem("dataUser");
    if (data === null) {
        user = null;
        return;
    }
    const parsed = JSON.parse(data);
    user = Object.assign(
        new User(parsed.name, parsed.code, parsed.age, parsed.playerClass),
        parsed
    );
}


const buttonsMenu = document.querySelectorAll('.header-menu button');
const sectionView = document.querySelectorAll('.view');
const logout = document.getElementById('logout');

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
        //Lo de los items es de ejemplo por ahora
        añadirItems();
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


function showInventory() {
    const inventory = document.getElementById('inventory-list');
    inventory.replaceChildren();

    if (user.inventory.length <= 0) {
        const empty = document.createElement('p');
        empty.textContent = "Todavia no has comprado ningun item";
        inventory.append(empty);
        console.log(user.inventory);
    } else {
        //Esto igual lo podemos hacer en una funcion que se pueda reutilizar para la tienda
        //Pero por ahora se queda asi
        user.inventory.forEach(item => {
            const li = document.createElement('li');

            const name = document.createElement('h3');
            name.textContent = item.name;

            const desc = document.createElement('p');
            desc.textContent = item.description;

            const price = document.createElement('p');
            price.textContent = `Precio de venta: ${item.halfPrice()}€`;

            const img = document.createElement('img');
            img.src = item.img;

            const sellBtn = document.createElement('button');
            sellBtn.textContent = "Vender";
            sellBtn.addEventListener('click', () => {
                confirm('Estas seguro de que quieres vender este objeto');
                if (!confirm) {
                    return;
                } else {
                    user.sellItem(item.id);
                    li.innerHTML = "";
                }  
            });

            inventory.append(li);
            li.append(img, name, desc, price, sellBtn);
        });
    }
}
//Funcion de ejemplo por ahora
function añadirItems() {
    const i1 = new Items(1, 'Martillo', 'Guerrero', 30, 'Arma corta y poderosa', './img/02_hacha.png');
    const i2 = new Items(2, 'Arco', 'Arquero', 20, 'Distancias largas', './img/03_arco.png');
    const i3 = new Items(3, 'Espada', 'Mago', 40, 'Arma versatil y potente', './img/05_espada.png');
    const i4 = new Items(4, 'Ballesta', 'Arquero', 15, 'Distancias medias y largas', './img/02_hacha.png');
    user.inventory = [i1, i2, i3, i4];
    saveUser();
}


loadPlayer();
if (user !== null) {
    showView("shop");
} else {
    showView("login");
} 