export class Items{
    constructor(id,name,category,price,description,img){
        this.id = id;
        this.name = name;
        this.category = category;
        this.price = price;
        this.description = description;
        this.img = img;
    }
    halfPrice(){
        return this.price/2;
    }
}