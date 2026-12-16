export class User {
    constructor(name, code, age, playerClass) {
        this.name = name;
        this.code = code;
        this.age = age;
        this.playerClass = playerClass;
        this.gold = 500;
        this.inventory = [];
        this.missionsCompleted = 0;
        this.createdAt = new Date();
    }
    doTask(goldTask) {
        if (goldTask <= this.gold) {
            this.gold -= goldTask;
            return true;
        } else {
            return false;
        }
    }
    buyItem(item) {
        if (item.price <= this.gold) {
            this.gold -= item.price;
            this.inventory.push(item);
            return true;
        } else {
            return false;
        }
    }
    sellItem(id) {
        const foundItem = this.inventory.findIndex(item => item.id === id);
        if (foundItem === -1) {
            return undefined;
        } else {
            this.gold += this.inventory[foundItem].halfPrice();
            return this.inventory.splice(foundItem, 1);
        }

    }
    addGold(amountGold) {
        this.gold += amountGold;
    }
    inventoryPrice() {
        return this.inventory.reduce((acc, item) => acc + item.halfPrice(), 0);
    }
    mostrarUsuario() {
        console.log(`Nombre: ${this.name} | Codigo: ${this.code} | Edad: ${this.age} | Clase: ${this.playerClass}`);
    }
    formattedDate() {
       return new Date(this.createdAt).toLocaleString('es-ES', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });
    }
}