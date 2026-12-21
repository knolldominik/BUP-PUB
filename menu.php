<?php

$adatok = require 'php/TermekAdatok.php';

require_once 'php/TermekRepository.php';

$repo = new TermekRepository($adatok);

?>


<!DOCTYPE html>
<html lang="hu">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Étlap és itallap - BUP PUB</title>
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-gray-900 text-gray-200">

    <header>
        <div class="max-w-6xl mx-auto p-4 flex flex-wrap justify-between items-center fixed top-0 left-0 w-full z-50 bg-gray-900 text-white p-4 shadow-md w-auto">
            <a href="index.html" class="text-3xl font-bold font-serif text-yellow-400">BUP PUB</a>
            <nav class="flex flex-wrap gap-4 align-items-end">
                <a href="index.html" class="hover:text-yellow-400">Főoldal</a>
                <a href="menu.php" class="text-yellow-400">Étlap</a>
                <a href="foglalas.html" class="hover:text-yellow-400">Foglalás</a>
                <a href="esemenyek.html" class="hover:text-yellow-400">Események</a>
                <a href="galeria.html" class="hover:text-yellow-400">Galéria</a>
                <a href="rolunk.html" class="hover:text-yellow-400">Rólunk</a>
                <a href="kapcsolat.html" class="hover:text-yellow-400">Kapcsolat</a>
            </nav>
        </div>
    </header>

    <div class="bg-cover bg-center bg-fixed" style="background-image: url('https://images.unsplash.com/photo-1457092716468-97352752b749?auto=format&fit=crop&w=1600&q=60')">
    <div class="min-h-screen bg-black bg-opacity-80">
    <main class="max-w-6xl mx-auto px-4 pt-32 pb-16">

        <h1 class="text-4xl md:text-6xl font-bold font-serif text-yellow-400 mb-4">Étlap és itallap</h1>
        <p class="text-lg md:text-xl mb-12">Válogass <?= $repo->countItal() ?> alkoholos ital és <?= $repo->countEtel() ?> étel vagy nasi közül</p>

        <!-- <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div class="reveal bg-gray-800 rounded-lg p-6">
                <h2 class="text-xl font-bold text-yellow-400 mb-2">Csapolt sörök (0,5 l)</h2>
                <ul><li class="flex justify-between py-2 border-b border-gray-700"><span>Házi lager (1)</span><span class="text-yellow-400">1 400 Ft</span></li><li class="flex justify-between py-2 border-b border-gray-700"><span>IPA (1)</span><span class="text-yellow-400">1 890 Ft</span></li><li class="flex justify-between py-2 border-b border-gray-700"><span>Barna sör (1)</span><span class="text-yellow-400">1 790 Ft</span></li><li class="flex justify-between py-2 border-b border-gray-700"><span>Cider</span><span class="text-yellow-400">1 690 Ft</span></li></ul>
            </div>
            <div class="reveal bg-gray-800 rounded-lg p-6">
                <h2 class="text-xl font-bold text-yellow-400 mb-2">Koktélok és rövidek</h2>
                <ul><li class="flex justify-between py-2 border-b border-gray-700"><span>Gin tonic</span><span class="text-yellow-400">2 600 Ft</span></li><li class="flex justify-between py-2 border-b border-gray-700"><span>Whisky sour (3)</span><span class="text-yellow-400">2 900 Ft</span></li><li class="flex justify-between py-2 border-b border-gray-700"><span>Pálinka, 4 cl</span><span class="text-yellow-400">1 800 Ft</span></li><li class="flex justify-between py-2 border-b border-gray-700"><span>Házi limonádé</span><span class="text-yellow-400">1 200 Ft</span></li></ul>
            </div>
            <div class="reveal bg-gray-800 rounded-lg p-6">
                <h2 class="text-xl font-bold text-yellow-400 mb-2">Ételek</h2>
                <ul><li class="flex justify-between py-2 border-b border-gray-700"><span>Burger (1, 3, 7)</span><span class="text-yellow-400">4 200 Ft</span></li><li class="flex justify-between py-2 border-b border-gray-700"><span>Csirkeszárny (7)</span><span class="text-yellow-400">3 400 Ft</span></li><li class="flex justify-between py-2 border-b border-gray-700"><span>Hagymakarika (1)</span><span class="text-yellow-400">1 900 Ft</span></li><li class="flex justify-between py-2 border-b border-gray-700"><span>Sajttál (7, 8)</span><span class="text-yellow-400">3 900 Ft</span></li></ul>
            </div>
        </div>
        <p class="reveal text-sm text-gray-400 mb-12">1 glutén, 3 tojás, 7 tej, 8 diófélék</p> -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div class="reveal">
                <img src="https://images.unsplash.com/photo-1567696911980-2eed69a46042?auto=format&fit=crop&w=800&q=70" alt="Sörcsapok" class="w-full h-64 object-cover rounded-lg transition-transform duration-300 ease-in-out hover:scale-110 img-fluid">
                <p class="text-sm text-gray-400 mt-1">Fotó: <a href="https://unsplash.com/photos/_fLgxjACz5k" class="underline">Fábio Alves / Unsplash</a></p>
            </div>
            <div class="reveal">
                <img src="https://images.unsplash.com/photo-1766589221562-e16eeacca795?auto=format&fit=crop&w=800&q=70" alt="Csirkeszárny" class="w-full h-64 object-cover rounded-lg transition-transform duration-300 ease-in-out hover:scale-110 img-fluid">
                <p class="text-sm text-gray-400 mt-1">Fotó: <a href="https://unsplash.com/photos/R3ETmx6ilEM" class="underline">Diego Arenas de Rodrigo / Unsplash</a></p>
            </div>
            <div class="reveal">
                <img src="https://images.unsplash.com/photo-1597290282695-edc43d0e7129?auto=format&fit=crop&w=800&q=70" alt="Italos polc" class="w-full h-64 object-cover rounded-lg transition-transform duration-300 ease-in-out hover:scale-110 img-fluid">
                <p class="text-sm text-gray-400 mt-1">Fotó: <a href="https://unsplash.com/photos/Lwx-q6OdGAc" class="underline">Edgar Chaparro / Unsplash</a></p>
            </div>
        </div>
    </main>
    </div>
    </div>
    <p class="bg-black text-center text-sm text-gray-400 p-2">Háttérfotó: <a href="https://unsplash.com/photos/brown-brick-wall-photography-Os18w3ys5jo" class="underline">yucar studios / Unsplash</a></p>

    <footer class="bg-black text-center p-6">
        <p>BUP PUB - 1075 Budapest, Példa utca 12. - +36 1 000 0000</p>
        <p>H-Cs: 16:00-02:00, P-Szo: 16:00-04:00, V: 16:00-00:00</p>
        <p>18 éven aluliakat alkohollal nem szolgálunk ki</p>
        <p>Ez csak egy egyéni projekt, nem valós helyszín</p>
    </footer>

    <script>
        const elemek = document.querySelectorAll('.reveal');

        const figyelo = new IntersectionObserver((bejegyzesek) => {
            bejegyzesek.forEach((b) => {
                if (b.isIntersecting) {
                    b.target.classList.remove('opacity-0', 'translate-y-8');
                    figyelo.unobserve(b.target);
                }
            });
        }, { threshold: 0.15 });

        elemek.forEach((e, i) => {
            e.classList.add('opacity-0', 'translate-y-8', 'transition-all', 'duration-1000');
            figyelo.observe(e);
        });
    </script>

</body>
</html>
