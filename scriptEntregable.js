const buttonsMenu = document.querySelectorAll('.header-menu button');
const sectionView = document.querySelectorAll('.view');
const logout = document.getElementById('logout');
const createUserBtn = document.getElementById('create-button');

//Esta es una primera idea de como ira la navegacion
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

logout.addEventListener('click', (event) => {
    showView("login");
    //Va a eliminar los datos del local storage
});

createUserBtn.addEventListener('click', (event) => {
    showView("user");
    //Va a crear al objeto de la clase usuario y lo va a guardar en el local storage 
});
