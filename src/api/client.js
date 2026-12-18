const MOCK_DELAY_MS = Number(import.meta.env.VITE_API_DELAY_MS) || 220;

export const CATEGORIES = [
  'Видеокарты',
  'Процессоры',
  'Материнские платы',
  'Память и накопители',
  'Питание и охлаждение',
];

const CATALOG_PRODUCTS = [
  {
    id: 'gpu-rtx-4080-super',
    title: 'GeForce RTX 4080 Super 16GB OC',
    category: 'Видеокарты',
    price: 118900,
    inStock: true,
    rating: 4.9,
    image: '/products/gpu-rtx4080.jpg',
    description:
      'Графический ускоритель на архитектуре Ada Lovelace с 16 ГБ видеопамяти GDDR6X, трёхвентиляторной системой охлаждения и аппаратной трассировкой лучей для 4K-гейминга и 3D-рендеринга.',
  },
  {
    id: 'cpu-ryzen-7-7800x3d',
    title: 'AMD Ryzen 7 7800X3D AM5',
    category: 'Процессоры',
    price: 44900,
    inStock: true,
    rating: 4.9,
    image: '/products/cpu-ryzen7.jpg',
    description:
      'Восьмиядерный процессор с технологией 3D V-Cache объёмом 96 МБ L3. Обеспечивает минимальные задержки и стабильный высокий фреймрейт в современных играх при низком тепловыделении.',
  },
  {
    id: 'mobo-strix-x670e',
    title: 'ASUS ROG Strix X670E-F Gaming',
    category: 'Материнские платы',
    price: 38500,
    inStock: true,
    rating: 4.8,
    image: '/products/mobo-x670e.jpg',
    description:
      'Плата формата ATX на чипсете X670E с усиленной подсистемой питания 16+2 фазы, поддержкой PCIe 5.0 для видеокарты и накопителей M.2, а также встроенным модулем Wi-Fi 6E.',
  },
  {
    id: 'ram-trident-z5-32',
    title: 'G.Skill Trident Z5 32GB DDR5-6000',
    category: 'Память и накопители',
    price: 14900,
    inStock: true,
    rating: 4.8,
    image: '/products/ram-ddr5.jpg',
    description:
      'Двухканальный комплект оперативной памяти 2x16 ГБ DDR5 с таймингами CL30, профилями EXPO/XMP 3.0 и алюминиевыми радиаторами с тонкой световой линией.',
  },
  {
    id: 'ssd-samsung-990-pro',
    title: 'Samsung 990 PRO 2TB NVMe M.2',
    category: 'Память и накопители',
    price: 19900,
    inStock: true,
    rating: 4.9,
    image: '/products/ssd-990pro.jpg',
    description:
      'Твердотельный накопитель PCIe 4.0 x4 со скоростью последовательного чтения до 7450 МБ/с и низкопрофильным алюминиевым радиатором для стабильной работы под нагрузкой.',
  },
  {
    id: 'psu-seasonic-gx850',
    title: 'Seasonic Focus GX-850 ATX 3.0',
    category: 'Питание и охлаждение',
    price: 16400,
    inStock: true,
    rating: 4.9,
    image: '/products/psu-850w.jpg',
    description:
      'Полностью модульный блок питания мощностью 850 Вт с сертификатом 80 PLUS Gold, нативным разъёмом 12VHPWR и полупассивным режимом вентилятора.',
  },
  {
    id: 'cooler-kraken-360',
    title: 'NZXT Kraken 360 Liquid Cooler',
    category: 'Питание и охлаждение',
    price: 21500,
    inStock: true,
    rating: 4.7,
    image: '/products/cooler-aio360.jpg',
    description:
      'Необслуживаемая система жидкостного охлаждения с радиатором 360 мм, тихой помпой седьмого поколения и шлангами в нейлоновой оплётке.',
  },
  {
    id: 'gpu-rx-7900-xtx',
    title: 'Radeon RX 7900 XTX 24GB Nitro',
    category: 'Видеокарты',
    price: 109900,
    inStock: false,
    rating: 4.7,
    image: '/products/gpu-rx7900.jpg',
    description:
      'Флагманская видеокарта с 24 ГБ памяти GDDR6 и широкой 384-битной шиной для высоких разрешений и ресурсоёмких рабочих проектов. Ожидается поставка на склад.',
  },
];

function createAbortError() {
  return new DOMException('Запрос отменён', 'AbortError');
}

function waitWithSignal(ms, signal) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(createAbortError());
      return;
    }

    let timerId;
    const onAbort = () => {
      clearTimeout(timerId);
      reject(createAbortError());
    };

    timerId = setTimeout(() => {
      signal?.removeEventListener('abort', onAbort);
      resolve();
    }, ms);

    signal?.addEventListener('abort', onAbort, { once: true });
  });
}

export async function fetchProducts({ query = '', signal } = {}) {
  await waitWithSignal(MOCK_DELAY_MS, signal);
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return [...CATALOG_PRODUCTS];
  }
  return CATALOG_PRODUCTS.filter(
    (product) =>
      product.title.toLowerCase().includes(normalized) ||
      product.category.toLowerCase().includes(normalized)
  );
}

export async function fetchProductById(id, { signal } = {}) {
  await waitWithSignal(MOCK_DELAY_MS, signal);
  const found = CATALOG_PRODUCTS.find((product) => product.id === id);
  if (!found) {
    throw new Error('Товар с таким идентификатором не найден в каталоге.');
  }
  return found;
}
