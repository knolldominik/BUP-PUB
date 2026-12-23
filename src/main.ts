import { Product } from './Classes/Product.ts';
import { ProductRepository } from './Classes/ProductRepository.ts';
import { UIManager } from './Classes/UIManager.ts';

const initialProducts: Product[] = [
    // Csapolt sör
    new Product('Házi lager', 'Csapolt sör', 'glutén', 4.6, 'víz, árpamaláta, komló, élesztő', 1400, 5, 'vegán', false, true),
    new Product('Kézműves IPA', 'Csapolt sör', 'glutén', 6.2, 'víz, árpamaláta, búzamaláta, komló, élesztő', 1890, 4, 'vegán', false, true),
    new Product('Barna ale', 'Csapolt sör', 'glutén', 5, 'víz, pörkölt árpamaláta, komló, élesztő', 1790, 5, 'vegán', false, true),
    new Product('Búza weizen', 'Csapolt sör', 'glutén', 5.2, 'víz, búzamaláta, árpamaláta, komló, élesztő', 1700, 5, 'vegán', false, true),
    new Product('Száraz cider', 'Csapolt sör', '-', 4.5, 'almamust, élesztő', 1690, 5, 'vegán', false, true),
    new Product('Vendégcsap (heti változó)', 'Csapolt sör', 'glutén', 5.5, 'a héten változó, kérdezd a pultost', 2100, 4, '-', true, true),
    // Palackos sör
    new Product('Gluténmentes sör', 'Palackos sör', '-', 4.5, 'víz, rizs, kukorica, komló, élesztő', 1700, 3.3, 'vegán', false, true),
    new Product('Alkoholmentes sör', 'Palackos sör', 'glutén', 0, 'víz, árpamaláta, komló, élesztő', 1300, 3.3, 'vegán', false, true),
    // Bor
    new Product('Száraz fehérbor (olaszrizling)', 'Bor', 'szulfitok', 12.5, 'szőlő', 1100, 1.5, 'vegán', false, true),
    new Product('Rozé', 'Bor', 'szulfitok', 12, 'szőlő', 1100, 1.5, 'vegán', false, true),
    new Product('Kékfrankos', 'Bor', 'szulfitok', 13, 'szőlő', 1300, 1.5, 'vegán', false, true),
    new Product('Tokaji furmint', 'Bor', 'szulfitok', 13.5, 'szőlő', 1600, 1.5, 'vegán', false, true),
    new Product('Forralt bor', 'Bor', 'szulfitok', 8, 'vörösbor, fahéj, szegfűszeg, narancs, cukor', 1600, 2, 'vegán', true, true),
    // Rövidital
    new Product('Whisky (blended)', 'Rövidital', '-', 40, 'gabonapárlat', 1900, 0.4, 'vegán', false, true),
    new Product('Bourbon', 'Rövidital', '-', 45, 'kukoricapárlat', 2200, 0.4, 'vegán', false, true),
    new Product('Rum (sötét)', 'Rövidital', '-', 40, 'melaszpárlat', 1900, 0.4, 'vegán', false, true),
    new Product('Vodka', 'Rövidital', '-', 40, 'gabonapárlat', 1600, 0.4, 'vegán', false, true),
    new Product('Gin', 'Rövidital', '-', 42, 'gabonapárlat, boróka, fűszerek', 1800, 0.4, 'vegán', false, true),
    new Product('Szilvapálinka', 'Rövidital', '-', 50, 'szilva', 1800, 0.4, 'vegán', false, true),
    new Product('Körtepálinka', 'Rövidital', '-', 50, 'körte', 1900, 0.4, 'vegán', false, true),
    new Product('Magyar gyógynövénylikőr', 'Rövidital', '-', 40, 'gyógynövények, fűszerek', 1700, 0.4, 'vegán', false, true),
    // Koktél
    new Product('Gin tonic', 'Koktél', '-', 9, 'gin, tonic, citrom, jég', 2600, 2.5, 'vegán', false, true),
    new Product('Moscow mule', 'Koktél', '-', 10, 'vodka, gyömbérsör, lime, menta', 2800, 2.5, 'vegán', false, true),
    new Product('Whisky sour', 'Koktél', 'tojás', 12, 'whisky, citromlé, cukorszirup, tojásfehérje', 2900, 1.5, 'vegetáriánus', false, true),
    new Product('Old fashioned', 'Koktél', '-', 32, 'bourbon, cukor, angostura, narancshéj', 3200, 1.2, 'vegán', false, true),
    new Product('Szilvás Old fashioned', 'Koktél', '-', 30, 'szilvapálinka, juharszirup, angostura, narancshéj', 3400, 1.2, 'vegán', true, true),
    new Product('Pálinkás mule', 'Koktél', '-', 9, 'körtepálinka, gyömbérsör, lime, menta', 2900, 2.5, 'vegán', true, true),
    new Product('Tokaji spritz', 'Koktél', 'szulfitok', 8, 'tokaji furmint, szóda, bodzaszörp, citrom', 2400, 2.5, 'vegán', true, true),
    new Product('Mojito', 'Koktél', '-', 9, 'rum, lime, menta, nádcukor, szóda', 2700, 3, 'vegán', false, true),
    // Alkoholmentes
    new Product('Cola', 'Alkoholmentes', '-', 0, 'szénsavas üdítőital', 800, 3.3, 'vegán', false, true),
    new Product('Házi limonádé', 'Alkoholmentes', '-', 0, 'citrom, menta, nádcukor, víz', 1200, 4, 'vegán', true, true),
    new Product('Gyömbérsör', 'Alkoholmentes', '-', 0, 'gyömbér, cukor, szénsavas víz', 900, 3.3, 'vegán', false, true),
    new Product('Ásványvíz', 'Alkoholmentes', '-', 0, 'ásványvíz', 600, 3.3, 'vegán', false, true),
    // Meleg ital
    new Product('Eszpresszó', 'Meleg ital', '-', 0, 'kávé', 700, 0.3, 'vegán', false, true),
    new Product('Forró csokoládé', 'Meleg ital', 'tej', 0, 'tej, étcsokoládé', 1100, 2.5, 'vegetáriánus', false, true),
    // Snack
    new Product('Sós mogyoró', 'Snack', 'földimogyoró', 0, 'pörkölt földimogyoró, só', 900, 0, 'vegán', false, true),
    new Product('Hagymakarika', 'Snack', 'glutén, tojás, tej', 0, 'hagyma, liszt, tojás, sör, olaj', 1900, 0, 'vegetáriánus', false, true),
    new Product('Rántott sajt sült burgonyával', 'Snack', 'glutén, tojás, tej', 0, 'trappista sajt, panír, burgonya, tartármártás', 3900, 0, 'vegetáriánus', false, true),
    new Product('Csirkeszárny BBQ', 'Snack', 'szója, mustár', 0, 'csirkeszárny, BBQ szósz, fűszerek', 3400, 0, '-', false, true),
    new Product('Lángos sajtosan', 'Snack', 'glutén, tej', 0, 'lisztes tészta, tejföl, sajt, fokhagyma', 2200, 0, 'vegetáriánus', true, true),
    new Product('Füstölt kolbász deszka', 'Snack', 'mustár', 0, 'füstölt kolbász, sajt, savanyúság, mustár, kenyér', 4800, 0, '-', true, true),
    // Főétel
    new Product('BUP PUB burger', 'Főétel', 'glutén, tojás, tej, mustár, szezámmag', 0, 'marhahús, briós zsemle, cheddar, szalonna, saláta, szósz, sült burgonya', 4200, 0, '-', false, true),
    new Product('Veggie burger', 'Főétel', 'glutén, szója, szezámmag, mustár', 0, 'zöldségpogácsa, briós zsemle, saláta, paradicsom, szósz, sült burgonya', 3900, 0, 'vegán', false, true),
    new Product('Fish and chips', 'Főétel', 'hal, glutén, tojás, mustár', 0, 'tengeri hal, sörtésztás bundában, sült burgonya, tartármártás', 4500, 0, '-', false, true),
    new Product('Pulled pork szendvics', 'Főétel', 'glutén, mustár, zeller', 0, 'sertéslapocka, BBQ szósz, káposztasaláta, zsemle', 3900, 0, '-', false, true),
    new Product('Caesar saláta', 'Főétel', 'hal, tojás, tej, glutén, mustár', 0, 'saláta, csirkemell, parmezán, krutonok, caesar öntet', 3600, 0, '-', false, true),
    // Desszert
    new Product('Somlói galuska', 'Desszert', 'glutén, tojás, tej, diófélék', 0, 'piskóta, csokoládé, dió, vanília krém, tejszínhab', 1900, 0, 'vegetáriánus', true, true),
    new Product('Brownie fagylalttal', 'Desszert', 'glutén, tojás, tej, diófélék', 0, 'csokoládé, vaj, tojás, liszt, dió, vaníliafagylalt', 2100, 0, 'vegetáriánus', false, true)
];

document.addEventListener("DOMContentLoaded", () => {
    const repository = new ProductRepository(initialProducts);
    new UIManager(repository);
});