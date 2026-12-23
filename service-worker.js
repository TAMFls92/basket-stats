const CACHE_NAME = "basket-stats-v1";

const FICHIERS = [
    "./",
    "./index.html",
    "./nouveau-match.html",
    "./match.html",
    "./fin-match.html",
    "./mes-matchs.html",
    "./statistiques-saison.html",
    "./carriere.html",
    "./details-match.html",
    "./manifest.json"
];


self.addEventListener("install", function(event) {

    event.waitUntil(

        caches.open(CACHE_NAME)
            .then(function(cache) {

                return cache.addAll(FICHIERS);

            })

    );

});


self.addEventListener("fetch", function(event) {

    event.respondWith(

        caches.match(event.request)
            .then(function(reponse) {

                if (reponse) {

                    return reponse;

                }

                return fetch(event.request);

            })

    );

});