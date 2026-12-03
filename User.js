export class User{
    constructor(name,code,age,playerClass){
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
        if(goldTask <= this.gold){
            this.gold -= goldTask;
            return true;
        }else{
            return false;
        }
    }
    buyItem(item){
        if(item.price <=this.gold){
            this.gold -= item.price;
            this.inventory = [...item];
            return true;
        }else{
            return false;
        }
    }
    addGold(amountGold){
        this.gold += amountGold; 
    }
    inventoryPrice(){
        return this.inventory.reduce((acc,item)=> acc + item.price,0);
    }
    mostrarUsuario(){
        console.log(`Nombre: ${this.name} | Codigo: ${this.code} | Edad: ${this.age} | Clase: ${this.playerClass}`);
    }
}