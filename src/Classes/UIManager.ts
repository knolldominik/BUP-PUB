import type { Product } from "./Product.ts";
import { ProductRepository, splitAllergens } from "./ProductRepository.ts";
import type { AlcoholLevel, DietFilter, ProductFilter } from "./ProductRepository.ts";
import { isFilterActive } from "./ProductRepository.ts";

interface UIElements {
    countDrinks: HTMLElement;
    countMeals: HTMLElement;
    form: HTMLFormElement;
    search: HTMLInputElement;
    category: HTMLSelectElement;
    alcohol: HTMLSelectElement;
    minPrice: HTMLInputElement;
    maxPrice: HTMLInputElement;
    diet: HTMLSelectElement;
    allergen: HTMLSelectElement;
    featured: HTMLInputElement;
    reset: HTMLButtonElement;
    resultCount: HTMLElement;
    list: HTMLElement;
}

function byId<T extends HTMLElement>(id: string): T {
    const element = document.getElementById(id);
    if (!element) {
        throw new Error(`Hiányzó elem a HTML-ből: #${id}`);
    }
    return element as T;
}

export class UIManager {
    private repo: ProductRepository;
    private elements: UIElements;

    public constructor(repository: ProductRepository) {
        this.repo = repository;
        this.elements = {
            countDrinks: byId("countDrinks"),
            countMeals: byId("countMeals"),
            form: byId("filterForm"),
            search: byId("searchInput"),
            category: byId("categoryFilter"),
            alcohol: byId("alcoholFilter"),
            minPrice: byId("minPrice"),
            maxPrice: byId("maxPrice"),
            diet: byId("dietFilter"),
            allergen: byId("allergenFilter"),
            featured: byId("featuredFilter"),
            reset: byId("resetButton"),
            resultCount: byId("resultCount"),
            list: byId("productList")
        };

        this.fillSelect(this.elements.category, this.repo.getCategories());
        this.fillSelect(this.elements.allergen, this.repo.getAllergens());
        this.setCountStats();
        this.setupListeners();
        this.render();
    }

    public setCountStats(): void {
        this.elements.countDrinks.textContent = this.repo.countAlcoholicDrinks().toString();
        this.elements.countMeals.textContent = this.repo.countMeals().toString();
    }

    private setupListeners(): void {
        const controls = [
            this.elements.search, this.elements.category, this.elements.alcohol,
            this.elements.minPrice, this.elements.maxPrice, this.elements.diet,
            this.elements.allergen, this.elements.featured
        ];
        controls.forEach(control => control.addEventListener("input", () => this.render()));

        this.elements.form.addEventListener("submit", event => event.preventDefault());

        this.elements.reset.addEventListener("click", () => {
            this.elements.form.reset();
            this.render();
        });
    }

    private fillSelect(select: HTMLSelectElement, values: string[]): void {
        values.forEach(value => {
            const option = document.createElement("option");
            option.value = value;
            option.textContent = value;
            select.appendChild(option);
        });
    }

    private readFilter(): ProductFilter {
        const toNumber = (value: string): number | null => value.trim() === "" ? null : Number(value);

        return {
            search: this.elements.search.value,
            category: this.elements.category.value,
            alcohol: this.elements.alcohol.value as AlcoholLevel,
            minPrice: toNumber(this.elements.minPrice.value),
            maxPrice: toNumber(this.elements.maxPrice.value),
            diet: this.elements.diet.value as DietFilter,
            excludedAllergen: this.elements.allergen.value,
            onlyFeatured: this.elements.featured.checked
        };
    }

    public render(): void {
        const filter = this.readFilter();
        const results = this.repo.filter(filter);

        this.elements.resultCount.classList.toggle("hidden", !isFilterActive(filter));
        this.elements.resultCount.textContent = `Találatok száma: ${results.length} termék`;

        this.elements.list.replaceChildren();

        if (results.length === 0) {
            this.elements.list.appendChild(this.el("p", "text-lg text-gray-400", "Nincs a feltételeknek megfelelő termék."));
            return;
        }

        for (const [category, products] of this.repo.groupByCategory(results)) {
            this.elements.list.appendChild(this.createCategoryElement(category, products));
        }
    }

    private createCategoryElement(category: string, products: Product[]): HTMLElement {
        const section = this.el("section", "bg-gray-800 rounded-lg p-6 mb-8");
        section.appendChild(this.el("h2", "text-2xl font-bold font-serif text-yellow-400 mb-4", category));

        const grid = this.el("div", "grid grid-cols-1 md:grid-cols-2 gap-4");
        products.forEach(product => grid.appendChild(this.createProductElement(product)));
        section.appendChild(grid);

        return section;
    }

    private createProductElement(product: Product): HTMLElement {
        const card = this.el("article", product.available ? "bg-gray-900 rounded-lg p-4" : "bg-gray-900 rounded-lg p-4 opacity-60");

        const top = this.el("div", "flex justify-between gap-4");
        const title = this.el("h3", "font-bold", product.name);
        if (product.featured) {
            title.appendChild(this.el("span", "ml-2 bg-yellow-500 text-black text-xs font-bold rounded px-2 py-1", "Különlegesség"));
        }
        top.appendChild(title);
        top.appendChild(this.el("span", "text-yellow-400 font-bold whitespace-nowrap", `${product.price.toLocaleString("hu-HU")} Ft`));
        card.appendChild(top);

        const details = [this.formatQuantity(product.quantity)];
        if (product.alcohol > 0) details.push(`${product.alcohol.toLocaleString("hu-HU")}% alkohol`);
        if (product.diet !== "-") details.push(product.diet);
        card.appendChild(this.el("p", "text-sm text-gray-400 mt-1", details.join(" · ")));

        card.appendChild(this.el("p", "text-sm mt-2", product.ingredients));

        const allergens = splitAllergens(product);
        if (allergens.length > 0) {
            card.appendChild(this.el("p", "text-sm text-gray-400 mt-1", `Allergének: ${allergens.join(", ")}`));
        }
        if (!product.available) {
            card.appendChild(this.el("p", "text-sm text-red-400 mt-1", "Jelenleg nem elérhető"));
        }

        return card;
    }

    private formatQuantity(dl: number): string {
        const format = (n: number): string => Number(n.toFixed(2)).toLocaleString("hu-HU");
        if (dl === 0) return "1 adag";
        if (dl < 1) return `${format(dl * 10)} cl`;
        if (dl < 3) return `${format(dl)} dl`;
        return `${format(dl / 10)} l`;
    }

    private el<K extends keyof HTMLElementTagNameMap>(tag: K, className = "", text = ""): HTMLElementTagNameMap[K] {
        const element = document.createElement(tag);
        if (className) element.className = className;
        if (text) element.textContent = text;
        return element;
    }
}
