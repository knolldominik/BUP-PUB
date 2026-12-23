export interface ProductData {
    name: string;
    category: string;
    allergens: string;
    alcohol: number;
    ingredients: string;
    price: number;
    quantity: number;
    diet: string;
    featured: boolean;
    available: boolean;
}

export class Product implements ProductData {
    public name: string;
    public category: string;
    public allergens: string;
    public alcohol: number;
    public ingredients: string;
    public price: number;
    public quantity: number;
    public diet: string;
    public featured: boolean;
    public available: boolean;

    constructor(
        name: string,
        category: string,
        allergens: string,
        alcohol: number,
        ingredients: string,
        price: number,
        quantity: number,
        diet: string,
        featured: boolean,
        available: boolean
    ) {
        this.name = name;
        this.category = category;
        this.allergens = allergens;
        this.alcohol = alcohol;
        this.ingredients = ingredients;
        this.price = price;
        this.quantity = quantity;
        this.diet = diet;
        this.featured = featured;
        this.available = available;
    }
}