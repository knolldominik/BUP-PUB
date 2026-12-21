<?php

// 0 név: string | 1 kategória: string | 2 allergének ('-', ha nincs): string | 3 alkoholtartalom (vol%, 0 = nincs): float | 4 összetevők: string | 5 ár (Ft): int | 6 adag (dl vagy -): float | 7 diéta (vegán, vegetáriánus, '-'): string | 8 kiemelt (true/false): bool | 9 elérhető (true/false): bool



return [
    // Csapolt sör
    ['Házi lager', 'Csapolt sör', 'glutén', 4.6, 'víz, árpamaláta, komló, élesztő', 1400, 5, 'vegán', false, true],
    ['Kézműves IPA', 'Csapolt sör', 'glutén', 6.2, 'víz, árpamaláta, búzamaláta, komló, élesztő', 1890, 4, 'vegán', false, true],
    ['Barna ale', 'Csapolt sör', 'glutén', 5, 'víz, pörkölt árpamaláta, komló, élesztő', 1790, 5, 'vegán', false, true],
    ['Búza weizen', 'Csapolt sör', 'glutén', 5.2, 'víz, búzamaláta, árpamaláta, komló, élesztő', 1700, 5, 'vegán', false, true],
    ['Száraz cider', 'Csapolt sör', '-', 4.5, 'almamust, élesztő', 1690, 5, 'vegán', false, true],
    ['Vendégcsap (heti változó)', 'Csapolt sör', 'glutén', 5.5, 'a héten változó, kérdezd a pultost', 2100, 4, '-', true, true],

    // Palackos sör
    ['Gluténmentes sör', 'Palackos sör', '-', 4.5, 'víz, rizs, kukorica, komló, élesztő', 1700, 3.3, 'vegán', false, true],
    ['Alkoholmentes sör', 'Palackos sör', 'glutén', 0, 'víz, árpamaláta, komló, élesztő', 1300, 3.3, 'vegán', false, true],

    // Bor
    ['Száraz fehérbor (olaszrizling)', 'Bor', 'szulfitok', 12.5, 'szőlő', 1100, 1.5, 'vegán', false, true],
    ['Rozé', 'Bor', 'szulfitok', 12, 'szőlő', 1100, 1.5, 'vegán', false, true],
    ['Kékfrankos', 'Bor', 'szulfitok', 13, 'szőlő', 1300, 1.5, 'vegán', false, true],
    ['Tokaji furmint', 'Bor', 'szulfitok', 13.5, 'szőlő', 1600, 1.5, 'vegán', false, true],
    ['Forralt bor', 'Bor', 'szulfitok', 8, 'vörösbor, fahéj, szegfűszeg, narancs, cukor', 1600, 2, 'vegán', true, true],

    // Rövidital
    ['Whisky (blended)', 'Rövidital', '-', 40, 'gabonapárlat', 1900, 0.4, 'vegán', false, true],
    ['Bourbon', 'Rövidital', '-', 45, 'kukoricapárlat', 2200, 0.4, 'vegán', false, true],
    ['Rum (sötét)', 'Rövidital', '-', 40, 'melaszpárlat', 1900, 0.4, 'vegán', false, true],
    ['Vodka', 'Rövidital', '-', 40, 'gabonapárlat', 1600, 0.4, 'vegán', false, true],
    ['Gin', 'Rövidital', '-', 42, 'gabonapárlat, boróka, fűszerek', 1800, 0.4, 'vegán', false, true],
    ['Szilvapálinka', 'Rövidital', '-', 50, 'szilva', 1800, 0.4, 'vegán', false, true],
    ['Körtepálinka', 'Rövidital', '-', 50, 'körte', 1900, 0.4, 'vegán', false, true],
    ['Magyar gyógynövénylikőr', 'Rövidital', '-', 40, 'gyógynövények, fűszerek', 1700, 0.4, 'vegán', false, true],

    // Koktél
    ['Gin tonic', 'Koktél', '-', 9, 'gin, tonic, citrom, jég', 2600, 2.5, 'vegán', false, true],
    ['Moscow mule', 'Koktél', '-', 10, 'vodka, gyömbérsör, lime, menta', 2800, 2.5, 'vegán', false, true],
    ['Whisky sour', 'Koktél', 'tojás', 12, 'whisky, citromlé, cukorszirup, tojásfehérje', 2900, 1.5, 'vegetáriánus', false, true],
    ['Old fashioned', 'Koktél', '-', 32, 'bourbon, cukor, angostura, narancshéj', 3200, 1.2, 'vegán', false, true],
    ['Szilvás Old fashioned', 'Koktél', '-', 30, 'szilvapálinka, juharszirup, angostura, narancshéj', 3400, 1.2, 'vegán', true, true],
    ['Pálinkás mule', 'Koktél', '-', 9, 'körtepálinka, gyömbérsör, lime, menta', 2900, 2.5, 'vegán', true, true],
    ['Tokaji spritz', 'Koktél', 'szulfitok', 8, 'tokaji furmint, szóda, bodzaszörp, citrom', 2400, 2.5, 'vegán', true, true],
    ['Mojito', 'Koktél', '-', 9, 'rum, lime, menta, nádcukor, szóda', 2700, 3, 'vegán', false, true],

    // Alkoholmentes
    ['Cola', 'Alkoholmentes', '-', 0, 'szénsavas üdítőital', 800, 3.3, 'vegán', false, true],
    ['Házi limonádé', 'Alkoholmentes', '-', 0, 'citrom, menta, nádcukor, víz', 1200, 4, 'vegán', true, true],
    ['Gyömbérsör', 'Alkoholmentes', '-', 0, 'gyömbér, cukor, szénsavas víz', 900, 3.3, 'vegán', false, true],
    ['Ásványvíz', 'Alkoholmentes', '-', 0, 'ásványvíz', 600, 3.3, 'vegán', false, true],

    // Meleg ital
    ['Eszpresszó', 'Meleg ital', '-', 0, 'kávé', 700, 0.3, 'vegán', false, true],
    ['Forró csokoládé', 'Meleg ital', 'tej', 0, 'tej, étcsokoládé', 1100, 2.5, 'vegetáriánus', false, true],

    // Snack
    ['Sós mogyoró', 'Snack', 'földimogyoró', 0, 'pörkölt földimogyoró, só', 900, '-', 'vegán', false, true],
    ['Hagymakarika', 'Snack', 'glutén, tojás, tej', 0, 'hagyma, liszt, tojás, sör, olaj', 1900, '-', 'vegetáriánus', false, true],
    ['Rántott sajt sült burgonyával', 'Snack', 'glutén, tojás, tej', 0, 'trappista sajt, panír, burgonya, tartármártás', 3900, '-', 'vegetáriánus', false, true],
    ['Csirkeszárny BBQ', 'Snack', 'szója, mustár', 0, 'csirkeszárny, BBQ szósz, fűszerek', 3400, '-', '-', false, true],
    ['Lángos sajtosan', 'Snack', 'glutén, tej', 0, 'lisztes tészta, tejföl, sajt, fokhagyma', 2200, '-', 'vegetáriánus', true, true],
    ['Füstölt kolbász deszka', 'Snack', 'mustár', 0, 'füstölt kolbász, sajt, savanyúság, mustár, kenyér', 4800, '-', '-', true, true],

    // Főétel
    ['BUP PUB burger', 'Főétel', 'glutén, tojás, tej, mustár, szezámmag', 0, 'marhahús, briós zsemle, cheddar, szalonna, saláta, szósz, sült burgonya', 4200, '-', '-', false, true],
    ['Veggie burger', 'Főétel', 'glutén, szója, szezámmag, mustár', 0, 'zöldségpogácsa, briós zsemle, saláta, paradicsom, szósz, sült burgonya', 3900, '-', 'vegán', false, true],
    ['Fish and chips', 'Főétel', 'hal, glutén, tojás, mustár', 0, 'tengeri hal, sörtésztás bundában, sült burgonya, tartármártás', 4500, '-', '-', false, true],
    ['Pulled pork szendvics', 'Főétel', 'glutén, mustár, zeller', 0, 'sertéslapocka, BBQ szósz, káposztasaláta, zsemle', 3900, '-', '-', false, true],
    ['Caesar saláta', 'Főétel', 'hal, tojás, tej, glutén, mustár', 0, 'saláta, csirkemell, parmezán, krutonok, caesar öntet', 3600, '-', '-', false, true],

    // Desszert
    ['Somlói galuska', 'Desszert', 'glutén, tojás, tej, diófélék', 0, 'piskóta, csokoládé, dió, vanília krém, tejszínhab', 1900, '-', 'vegetáriánus', true, true],
    ['Brownie fagylalttal', 'Desszert', 'glutén, tojás, tej, diófélék', 0, 'csokoládé, vaj, tojás, liszt, dió, vaníliafagylalt', 2100, '-', 'vegetáriánus', false, true],
];







// function termekek(): array
// {
//     $sorok = preg_split('/\R/', trim(TERMEK_ADATOK));
//     $fejlec = str_getcsv(array_shift($sorok), ';');
//     $termekek = [];

//     foreach ($sorok as $sor) {
//         $sor = trim($sor);
//         if ($sor === '' || $sor[0] === '#') {
//             continue;
//         }
//         $mezok = str_getcsv($sor, ';');
//         if (count($mezok) !== count($fejlec)) {
//             continue; // hibás sor, kihagyjuk
//         }
//         $t = array_combine($fejlec, array_map('trim', $mezok));

//         $t['alkohol'] = (float) str_replace(',', '.', $t['alkohol']);
//         $t['ar'] = (int) $t['ar'];
//         $t['allergenek'] = $t['allergenek'] === '-' ? [] : array_map('trim', explode(',', $t['allergenek']));
//         $t['kiemelt'] = $t['kiemelt'] === 'igen';
//         $t['elerheto'] = $t['elerheto'] === 'igen';

//         $termekek[] = $t;
//     }

//     return $termekek;
// }

// /**
//  * Kategóriák szerint csoportosítva adja vissza a termékeket, a fájlbeli sorrendben.
//  */
// function termekek_kategoriankent(): array
// {
//     $csoportok = [];
//     foreach (termekek() as $t) {
//         $csoportok[$t['kategoria']][] = $t;
//     }
//     return $csoportok;
// }
