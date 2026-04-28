const BREEDS_API_URL = "https://api.thecatapi.com/v1/breeds";
const IMAGES_SEARCH_URL = "https://api.thecatapi.com/v1/images/search";

/** Placeholder estático servido por Vite desde /public */
const PLACEHOLDER_IMAGE = "/placeholder.svg";

const imageUrlCache = new Map();

async function fetchJson(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("No se pudieron obtener datos de la API");
  }
  return response.json();
}

export async function fetchBreedsPage(limit = 8, page = 0) {
  const url = `${BREEDS_API_URL}?limit=${limit}&page=${page}`;
  return fetchJson(url);
}

/**
 * Una imagen representativa para una raza.
 * Usa caché en memoria por breedId para evitar llamadas repetidas.
 */
export async function fetchCoverImageForBreed(breedId) {
  if (!breedId) {
    return PLACEHOLDER_IMAGE;
  }

  const cached = imageUrlCache.get(breedId);
  if (cached !== undefined) {
    return cached;
  }

  const url = `${IMAGES_SEARCH_URL}?breed_ids=${encodeURIComponent(breedId)}&limit=1`;
  const data = await fetchJson(url);
  const imageUrl = Array.isArray(data) && data[0]?.url ? data[0].url : PLACEHOLDER_IMAGE;

  imageUrlCache.set(breedId, imageUrl);
  return imageUrl;
}

function normalizeAnimalFromBreed(breed, imageUrl) {
  return {
    id: breed.id,
    imageUrl,
    name: breed.name ?? "Gato sin raza",
    origin: breed.origin ?? "Desconocido",
    description: breed.description ?? "Descripción no disponible",
  };
}

async function mapWithConcurrency(items, concurrency, mapper) {
  const results = new Array(items.length);
  let index = 0;

  async function worker() {
    while (index < items.length) {
      const current = index;
      index += 1;
      results[current] = await mapper(items[current], current);
    }
  }

  const workers = Array.from({ length: Math.min(concurrency, items.length) }, () => worker());
  await Promise.all(workers);
  return results;
}

async function mapBreedsToAnimals(breeds) {
  return mapWithConcurrency(breeds, 4, async (breed) => {
    let imageUrl = breed.image?.url;

    if (!imageUrl) {
      imageUrl = await fetchCoverImageForBreed(breed.id);
    }

    return normalizeAnimalFromBreed(breed, imageUrl);
  });
}

/**
 * Una página de razas + imágenes (compatibilidad).
 */
export async function fetchAnimals(limit = 8, page = 0) {
  const breeds = await fetchBreedsPage(limit, page);
  return mapBreedsToAnimals(breeds);
}

/**
 * Recorre todas las páginas de `/v1/breeds` hasta vaciar resultados y devuelve todas las tarjetas.
 */
export async function fetchAllAnimals(pageSize = 25) {
  const allBreeds = [];
  let page = 0;

  while (true) {
    const breeds = await fetchBreedsPage(pageSize, page);

    if (!breeds.length) {
      break;
    }

    allBreeds.push(...breeds);

    if (breeds.length < pageSize) {
      break;
    }

    page += 1;
  }

  return mapBreedsToAnimals(allBreeds);
}
