import { Product } from "./Product.ts";

export type AlcoholLevel = "all" | "none" | "low" | "medium" | "high";
export type DietFilter = "all" | "vegetarian" | "vegan";

export interface ProductFilter {
    search: string;
    category: string;
    alcohol: AlcoholLevel;
    minPrice: number | null;
    maxPrice: number | null;
    diet: DietFilter;
    excludedAllergen: string;
    onlyFeatured: boolean;
}

export function defaultFilter(): ProductFilter {
    return {
        search: "",
        category: "",
        alcohol: "all",
        minPrice: null,
        maxPrice: null,
        diet: "all",
        excludedAllergen: "",
        onlyFeatured: false
    };
}

export function isFilterActive(filter: ProductFilter): boolean {
    const base = defaultFilter();
    return filter.search.trim() !== base.search
        || filter.category !== base.category
        || filter.alcohol !== base.alcohol
        || filter.minPrice !== base.minPrice
        || filter.maxPrice !== base.maxPrice
        || filter.diet !== base.diet
        || filter.excludedAllergen !== base.excludedAllergen
        || filter.onlyFeatured !== base.onlyFeatured;
}

export function splitAllergens(product: Product): string[] {
    return product.allergens
        .split(",")
        .map(a => a.trim())
        .filter(a => a !== "" && a !== "-");
}

// kisbetű, ékezetek nélkül
function normalize(text: string): string {
    return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

const MEAL_CATEGORIES = ["Snack", "Főétel", "Desszert"];

export class ProductRepository {
    private products: Product[] = [];

    public constructor(rawData: Product[]) {
        this.products = rawData.map(item => new Product(
            item.name,
            item.category,
            item.allergens,
            item.alcohol,
            item.ingredients,
            item.price,
            item.quantity,
            item.diet,
            item.featured,
            item.available
        ));
    }

    public countAlcoholicDrinks(): number {
        return this.products.filter(product => product.alcohol > 0).length;
    }

    public countMeals(): number {
        return this.products.filter(product => MEAL_CATEGORIES.includes(product.category)).length;
    }

    public getCategories(): string[] {
        return [...new Set(this.products.map(product => product.category))];
    }

    public getAllergens(): string[] {
        const all = this.products.flatMap(product => splitAllergens(product));
        return [...new Set(all)].sort((a, b) => a.localeCompare(b, "hu"));
    }

    public filter(filter: ProductFilter): Product[] {
        const search = normalize(filter.search.trim());

        return this.products.filter(product => {
            if (search !== "" && !normalize(product.name).includes(search)) return false;
            if (filter.category !== "" && product.category !== filter.category) return false;
            if (!this.matchesAlcohol(product, filter.alcohol)) return false;
            if (filter.minPrice !== null && product.price < filter.minPrice) return false;
            if (filter.maxPrice !== null && product.price > filter.maxPrice) return false;
            if (filter.diet === "vegan" && product.diet !== "vegán") return false;
            if (filter.diet === "vegetarian" && product.diet !== "vegán" && product.diet !== "vegetáriánus") return false;
            if (filter.excludedAllergen !== "" && splitAllergens(product).includes(filter.excludedAllergen)) return false;
            if (filter.onlyFeatured && !product.featured) return false;
            return true;
        });
    }

    public groupByCategory(products: Product[]): Map<string, Product[]> {
        const groups = new Map<string, Product[]>();
        for (const product of products) {
            const group = groups.get(product.category) ?? [];
            group.push(product);
            groups.set(product.category, group);
        }
        return groups;
    }

    private matchesAlcohol(product: Product, level: AlcoholLevel): boolean {
        switch (level) {
            case "none": return product.alcohol === 0;
            case "low": return product.alcohol > 0 && product.alcohol <= 7;
            case "medium": return product.alcohol > 7 && product.alcohol <= 20;
            case "high": return product.alcohol > 20;
            default: return true;
        }
    }
}
