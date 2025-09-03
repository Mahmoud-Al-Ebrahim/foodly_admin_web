'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"assets/AssetManifest.bin": "63231297b63d384c2ff0e8441fad7ad7",
"assets/AssetManifest.bin.json": "43f0f5cb8d274f6f4cf9aee952272243",
"assets/AssetManifest.json": "5549866011e3e2b0005ddbdcb7ccbb50",
"assets/assets/anime/cook.json": "aef97cb736534f0fdd70c076babf4baa",
"assets/assets/anime/delivery.json": "dec1e1857567b73e719639fb385face7",
"assets/assets/anime/empty.json": "505f7cd9b1c1f400d7750e2413769194",
"assets/assets/anime/shot.gif": "c48a21baf4b86c218126803fb50bd89f",
"assets/assets/foodly/bar.png": "c23e294cce5da3ad68ffbfa29dd58688",
"assets/assets/foodly/Bento%2520Box.png": "5809e2129c6ffe6216294246995bdbbd",
"assets/assets/foodly/chicken.png": "aa430e9e18a30006464fd715be01be73",
"assets/assets/foodly/chinese.png": "78b049d90a74310746137776d7c3b570",
"assets/assets/foodly/curry.png": "7ed72f86dcb1d8d15e8e02ec72a428d8",
"assets/assets/foodly/Hamburger.png": "6c7e37535507304e369ec1e0def9eedf",
"assets/assets/foodly/more.png": "0f0fcd5391fb03185dd588ec61f4395a",
"assets/assets/foodly/Pizza.png": "f2fa0da88b2c2a0ef6dc6b344d610bbe",
"assets/assets/foodly/Sushi.png": "3fdcebfff09e85ea9903df59ec289dbf",
"assets/assets/icons/calender.svg": "0275b803d2e1c5263d4c516742145394",
"assets/assets/icons/categories.svg": "085208c963808fa6aa8cf6ec3bd1e605",
"assets/assets/icons/closed_sign.svg": "46fed8278cb47fe1e4f64baf5ba193c9",
"assets/assets/icons/deliveries.svg": "95e79059928dec87480e9daecb255ff8",
"assets/assets/icons/deliver_food.svg": "afaed032253e2f66251bc8e2a9539233",
"assets/assets/icons/french_fries.svg": "ab3d713dbb9265b6272247a62dfb6280",
"assets/assets/icons/open_sign.svg": "5c38b714f0cfc8298ff6f4dc62246435",
"assets/assets/icons/orders.svg": "529b8437df1279609eae0fd7997c5355",
"assets/assets/icons/restaurants.svg": "832f371c5ed90041f9c069a9128b775e",
"assets/assets/icons/taco.svg": "0b92c842e733939e3f8d1ebbc66ab138",
"assets/assets/icons/usa.svg": "d900c14c1f6ba18791994694d67137b8",
"assets/assets/icons/users.svg": "536d06248bfbbd3f3a58b9706006c947",
"assets/assets/icons/wallet.svg": "6aae495735fb49afec4b5dc4ef5a6f92",
"assets/assets/images/Checkmark.png": "a1eef73aa7c62da4e1b9204b3d0a548b",
"assets/assets/images/delivery.png": "bfe4a0c8ca085de9944f9c816c824321",
"assets/assets/images/Diversity.png": "14732efb27806d4d4a54e26fb250ce9d",
"assets/assets/images/empty.png": "c3ea65c45b2b001735a0de510ca9f37d",
"assets/assets/images/Food.png": "8c4faf18eedcd88fb8015a6ec08c4c41",
"assets/assets/images/No.png": "289689aa951d4d05f29724c057b39107",
"assets/assets/images/profile.jpg": "fe9219e48213f4e9d12e14001aaefa10",
"assets/assets/images/rating_bk.jpg": "c8d474ece26bac60ea10b11f46b49673",
"assets/assets/images/restaurant_bk.png": "d383bc089c5661407643aafd9939c2e0",
"assets/assets/images/Scooter.png": "3744871a3b1aa0b12b2b0427bb863af7",
"assets/assets/images/Spaghetti.png": "d1be65b6efe15f2378ed6a475eccc9cf",
"assets/assets/images/Wallet.png": "42099fa8c2d933a72ef5baa0b590c00f",
"assets/FontManifest.json": "5d7b8f3f3c0a7db2fa05edcc3bb4a3d8",
"assets/fonts/MaterialIcons-Regular.otf": "e7069dfd19b331be16bed984668fe080",
"assets/NOTICES": "32f36589196de5e9019c19501c03890f",
"assets/packages/flutter_vector_icons/fonts/AntDesign.ttf": "3a2ba31570920eeb9b1d217cabe58315",
"assets/packages/flutter_vector_icons/fonts/Entypo.ttf": "31b5ffea3daddc69dd01a1f3d6cf63c5",
"assets/packages/flutter_vector_icons/fonts/EvilIcons.ttf": "140c53a7643ea949007aa9a282153849",
"assets/packages/flutter_vector_icons/fonts/Feather.ttf": "a76d309774d33d9856f650bed4292a23",
"assets/packages/flutter_vector_icons/fonts/FontAwesome.ttf": "b06871f281fee6b241d60582ae9369b9",
"assets/packages/flutter_vector_icons/fonts/FontAwesome5_Brands.ttf": "3b89dd103490708d19a95adcae52210e",
"assets/packages/flutter_vector_icons/fonts/FontAwesome5_Regular.ttf": "1f77739ca9ff2188b539c36f30ffa2be",
"assets/packages/flutter_vector_icons/fonts/FontAwesome5_Solid.ttf": "605ed7926cf39a2ad5ec2d1f9d391d3d",
"assets/packages/flutter_vector_icons/fonts/Fontisto.ttf": "b49ae8ab2dbccb02c4d11caaacf09eab",
"assets/packages/flutter_vector_icons/fonts/Foundation.ttf": "e20945d7c929279ef7a6f1db184a4470",
"assets/packages/flutter_vector_icons/fonts/Ionicons.ttf": "b3263095df30cb7db78c613e73f9499a",
"assets/packages/flutter_vector_icons/fonts/MaterialCommunityIcons.ttf": "b62641afc9ab487008e996a5c5865e56",
"assets/packages/flutter_vector_icons/fonts/MaterialIcons.ttf": "8ef52a15e44481b41e7db3c7eaf9bb83",
"assets/packages/flutter_vector_icons/fonts/Octicons.ttf": "f7c53c47a66934504fcbc7cc164895a7",
"assets/packages/flutter_vector_icons/fonts/SimpleLineIcons.ttf": "d2285965fe34b05465047401b8595dd0",
"assets/packages/flutter_vector_icons/fonts/Zocial.ttf": "1681f34aaca71b8dfb70756bca331eb2",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"canvaskit/canvaskit.js": "728b2d477d9b8c14593d4f9b82b484f3",
"canvaskit/canvaskit.js.symbols": "bdcd3835edf8586b6d6edfce8749fb77",
"canvaskit/canvaskit.wasm": "7a3f4ae7d65fc1de6a6e7ddd3224bc93",
"canvaskit/chromium/canvaskit.js": "8191e843020c832c9cf8852a4b909d4c",
"canvaskit/chromium/canvaskit.js.symbols": "b61b5f4673c9698029fa0a746a9ad581",
"canvaskit/chromium/canvaskit.wasm": "f504de372e31c8031018a9ec0a9ef5f0",
"canvaskit/skwasm.js": "ea559890a088fe28b4ddf70e17e60052",
"canvaskit/skwasm.js.symbols": "e72c79950c8a8483d826a7f0560573a1",
"canvaskit/skwasm.wasm": "39dd80367a4e71582d234948adc521c0",
"favicon.png": "5dcef449791fa27946b3d35ad8803796",
"flutter.js": "83d881c1dbb6d6bcd6b42e274605b69c",
"flutter_bootstrap.js": "99c61bc1d9c691cabd2aab27e0c9f597",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"index.html": "3c4c22f6be0f06086aa136ca934fd7a4",
"/": "3c4c22f6be0f06086aa136ca934fd7a4",
"main.dart.js": "3855efa30d64a2ede34ad5e5acf9c6d8",
"manifest.json": "33b7ee09f7f263812153c7363470b5c8",
"version.json": "262d40cd80cb756a81e8d45f758881ad"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
