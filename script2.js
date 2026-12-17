document.querySelector('#closeButton').addEventListener('click', () => {
    window.close();
});

const data = JSON.parse(localStorage.getItem('dataUser'));
const playerInfo = document.getElementById('player-info');

function addLine(text) {
    const p = document.createElement('p');
    p.textContent = text;
    playerInfo.append(p);
}

if (data) {
    addLine(`Nombre: ${data.name}`);
    addLine(`Codigo: ${data.code}`);
    addLine(`Edad: ${data.age}`);
    addLine(`Clase: ${data.playerClass}`);
    addLine(`Oro: ${data.gold}`);
    addLine(`Objetos: ${data.inventory.length || 'Vacio'}`);
    addLine(`Misiones completadas: ${data.missionsCompleted}`);
    addLine(`Fecha de creacion: ${new Date(data.createdAt).toLocaleString('es-ES')}`);
} else {
    addLine('No hay ningun usuario guardado');
}   