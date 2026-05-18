import adidasUltraboostImage from '../assets/products/adidas-ultraboost.png'
import airpodsProImage from '../assets/products/airpods-pro.png'
import dellXpsImage from '../assets/products/dell-xps.png'
import galaxyS24Image from '../assets/products/galaxy-s24.png'
import iphone15ProImage from '../assets/products/iphone-15-pro.png'
import macbookProImage from '../assets/products/macbook-pro.png'
import nikeAirMaxImage from '../assets/products/nike-air-max.png'
import sonyWh1000xm5Image from '../assets/products/sony-wh1000xm5.png'

const imageByType = {
  phone: iphone15ProImage,
  galaxy: galaxyS24Image,
  laptop: macbookProImage,
  dell: dellXpsImage,
  shoe: nikeAirMaxImage,
  sportShoe: adidasUltraboostImage,
  headphones: sonyWh1000xm5Image,
  earbuds: airpodsProImage,
}

const products = [
  ['iPhone 15 Pro', 'smartphones', 1199, 'phone', 'Компактный флагман с мощной камерой, ярким OLED-экраном и быстрым чипом.', 4.8, 9, 'Apple'],
  ['Samsung Galaxy S24', 'smartphones', 949, 'galaxy', 'Смартфон с плавным дисплеем, отличной автономностью и AI-функциями.', 4.6, 14, 'Samsung'],
  ['MacBook Pro 14', 'laptops', 2199, 'laptop', 'Производительный ноутбук для учебы, дизайна, разработки и монтажа.', 4.9, 5, 'Apple'],
  ['Dell XPS 13', 'laptops', 1399, 'dell', 'Легкий ноутбук с тонким корпусом и качественным экраном для ежедневной работы.', 4.4, 8, 'Dell'],
  ['Nike Air Max', 'sneakers', 149, 'shoe', 'Удобные кроссовки для города, прогулок и активного дня.', 4.6, 20, 'Nike'],
  ['Adidas Ultraboost', 'sneakers', 179, 'sportShoe', 'Спортивная модель с мягкой амортизацией и дышащим верхом.', 4.5, 18, 'Adidas'],
  ['Sony WH-1000XM5', 'headphones', 349, 'headphones', 'Беспроводные наушники с активным шумоподавлением и чистым звуком.', 4.8, 12, 'Sony'],
  ['AirPods Pro', 'headphones', 249, 'earbuds', 'Компактные наушники с прозрачным режимом и удобной зарядкой.', 4.7, 16, 'Apple'],
  ['Google Pixel 9', 'smartphones', 899, 'phone', 'Смартфон с чистым Android, умной камерой и быстрым обновлением системы.', 4.6, 11, 'Google'],
  ['Xiaomi 14', 'smartphones', 749, 'galaxy', 'Яркий смартфон с большим запасом мощности и быстрой зарядкой.', 4.5, 21, 'Xiaomi'],
  ['OnePlus 12', 'smartphones', 799, 'phone', 'Флагманский смартфон с плавным экраном и производительным процессором.', 4.7, 13, 'OnePlus'],
  ['Nothing Phone 2', 'smartphones', 699, 'galaxy', 'Стильный смартфон с необычным дизайном и удобной оболочкой.', 4.4, 10, 'Nothing'],
  ['Asus Zenfone 10', 'smartphones', 649, 'phone', 'Компактный Android-смартфон для тех, кто ценит скорость и размер.', 4.3, 7, 'Asus'],
  ['Motorola Edge 50', 'smartphones', 599, 'galaxy', 'Тонкий смартфон с хорошей камерой и экраном для мультимедиа.', 4.2, 19, 'Motorola'],
  ['Lenovo ThinkPad X1', 'laptops', 1699, 'dell', 'Надежный бизнес-ноутбук с удобной клавиатурой и прочным корпусом.', 4.7, 6, 'Lenovo'],
  ['HP Spectre x360', 'laptops', 1499, 'laptop', 'Трансформер для работы, учебы и презентаций с сенсорным экраном.', 4.5, 9, 'HP'],
  ['Asus ROG Zephyrus', 'laptops', 1899, 'dell', 'Игровой ноутбук с мощной графикой и быстрым дисплеем.', 4.8, 4, 'Asus'],
  ['Acer Swift Go', 'laptops', 899, 'laptop', 'Легкий ноутбук для учебы, поездок и повседневной работы.', 4.3, 15, 'Acer'],
  ['MSI Prestige 14', 'laptops', 1299, 'dell', 'Ноутбук для креативных задач, монтажа и многозадачности.', 4.4, 8, 'MSI'],
  ['Huawei MateBook 14', 'laptops', 999, 'laptop', 'Стильный ноутбук с тонкими рамками и хорошей автономностью.', 4.4, 12, 'Huawei'],
  ['New Balance 574', 'sneakers', 119, 'shoe', 'Классические кроссовки для города с мягкой посадкой.', 4.6, 26, 'New Balance'],
  ['Puma RS-X', 'sneakers', 109, 'sportShoe', 'Яркая спортивная модель для активного образа и прогулок.', 4.3, 17, 'Puma'],
  ['Reebok Classic', 'sneakers', 99, 'shoe', 'Лаконичные кроссовки с ретро-силуэтом на каждый день.', 4.5, 24, 'Reebok'],
  ['Nike Pegasus 41', 'sneakers', 139, 'sportShoe', 'Беговая модель с устойчивой амортизацией и легким верхом.', 4.7, 18, 'Nike'],
  ['Adidas Samba', 'sneakers', 129, 'shoe', 'Городская классика с узнаваемым силуэтом и плотной подошвой.', 4.6, 22, 'Adidas'],
  ['Asics Gel-Kayano', 'sneakers', 169, 'sportShoe', 'Кроссовки для тренировок с поддержкой стопы и мягким ходом.', 4.8, 14, 'Asics'],
  ['Bose QuietComfort', 'headphones', 329, 'headphones', 'Наушники с мягкими амбушюрами и сильным шумоподавлением.', 4.7, 15, 'Bose'],
  ['JBL Live 770NC', 'headphones', 199, 'headphones', 'Полноразмерные наушники с насыщенным басом и долгой работой.', 4.4, 21, 'JBL'],
  ['Sennheiser Momentum 4', 'headphones', 379, 'headphones', 'Премиальные наушники с детальным звучанием и удобным управлением.', 4.8, 8, 'Sennheiser'],
  ['Beats Studio Buds', 'headphones', 169, 'earbuds', 'Компактные TWS-наушники с плотным звуком и быстрой зарядкой.', 4.3, 19, 'Beats'],
  ['Samsung Galaxy Buds 3', 'headphones', 189, 'earbuds', 'Беспроводные наушники для звонков, спорта и музыки.', 4.4, 23, 'Samsung'],
  ['Anker Soundcore Q45', 'headphones', 149, 'headphones', 'Доступные наушники с хорошей автономностью и шумоподавлением.', 4.5, 28, 'Anker'],
  ['Apple Watch Series 10', 'smartwatches', 429, 'phone', 'Умные часы для тренировок, уведомлений и контроля здоровья.', 4.8, 12, 'Apple'],
  ['Samsung Galaxy Watch 7', 'smartwatches', 329, 'galaxy', 'Часы с ярким экраном, трекингом сна и спортивными режимами.', 4.5, 16, 'Samsung'],
  ['Garmin Venu 3', 'smartwatches', 449, 'phone', 'Спортивные часы с точной навигацией и долгой автономностью.', 4.7, 7, 'Garmin'],
  ['Huawei Watch GT 4', 'smartwatches', 249, 'galaxy', 'Элегантные часы с большим набором фитнес-функций.', 4.4, 18, 'Huawei'],
  ['iPad Air 11', 'tablets', 599, 'phone', 'Планшет для учебы, рисования, заметок и мультимедиа.', 4.7, 14, 'Apple'],
  ['Samsung Galaxy Tab S9', 'tablets', 699, 'galaxy', 'Android-планшет с ярким экраном и стилусом в комплекте.', 4.6, 11, 'Samsung'],
  ['Lenovo Tab P12', 'tablets', 399, 'dell', 'Большой планшет для фильмов, учебы и работы с документами.', 4.3, 20, 'Lenovo'],
  ['Xiaomi Pad 6', 'tablets', 349, 'laptop', 'Производительный планшет с плавным экраном и тонким корпусом.', 4.4, 17, 'Xiaomi'],
  ['Canon EOS R50', 'cameras', 799, 'dell', 'Компактная камера для фото, видео и контента в социальных сетях.', 4.6, 6, 'Canon'],
  ['Sony ZV-E10', 'cameras', 749, 'laptop', 'Камера для блогов, стримов и съемки в путешествиях.', 4.7, 8, 'Sony'],
  ['Fujifilm X-T30 II', 'cameras', 899, 'dell', 'Стильная камера с выразительной цветопередачей и ручным управлением.', 4.8, 5, 'Fujifilm'],
  ['GoPro Hero 12', 'cameras', 399, 'phone', 'Экшн-камера для спорта, поездок и динамичных видео.', 4.5, 13, 'GoPro'],
  ['PlayStation 5', 'gaming', 549, 'dell', 'Игровая консоль нового поколения с быстрым SSD и эксклюзивами.', 4.9, 9, 'Sony'],
  ['Xbox Series X', 'gaming', 499, 'laptop', 'Мощная консоль для игр в 4K и подписочных сервисов.', 4.7, 10, 'Microsoft'],
  ['Nintendo Switch OLED', 'gaming', 349, 'phone', 'Портативная консоль с ярким OLED-экраном и семейными играми.', 4.8, 15, 'Nintendo'],
  ['Steam Deck OLED', 'gaming', 649, 'dell', 'Портативный игровой компьютер с большим экраном и удобным управлением.', 4.6, 7, 'Valve'],
  ['Logitech MX Master 3S', 'accessories', 99, 'dell', 'Эргономичная мышь для продуктивной работы и точного управления.', 4.8, 32, 'Logitech'],
  ['Keychron K3 Pro', 'accessories', 119, 'laptop', 'Низкопрофильная механическая клавиатура для работы и печати.', 4.6, 18, 'Keychron'],
  ['Anker PowerCore 20K', 'accessories', 59, 'phone', 'Внешний аккумулятор для смартфонов, планшетов и наушников.', 4.5, 36, 'Anker'],
  ['Belkin MagSafe Stand', 'accessories', 89, 'phone', 'Беспроводная зарядная станция для рабочего стола.', 4.4, 21, 'Belkin'],
  ['LG UltraFine 27', 'monitors', 499, 'dell', 'Монитор с четкой картинкой для дизайна, учебы и офисной работы.', 4.6, 12, 'LG'],
  ['Samsung Odyssey G5', 'monitors', 349, 'laptop', 'Игровой монитор с высокой частотой обновления и изогнутым экраном.', 4.5, 14, 'Samsung'],
  ['Dell UltraSharp 24', 'monitors', 299, 'dell', 'Рабочий монитор с точной цветопередачей и удобной подставкой.', 4.7, 16, 'Dell'],
  ['BenQ ScreenBar', 'accessories', 129, 'laptop', 'Настольная лампа для монитора с мягкой подсветкой рабочего места.', 4.6, 20, 'BenQ'],
]

export const mockProducts = products.map((product, index) => ({
  id: index + 1,
  title: product[0],
  category: product[1],
  price: product[2],
  thumbnail: imageByType[product[3]],
  description: product[4],
  rating: product[5],
  stock: product[6],
  brand: product[7],
}))

export const mockCategories = [...new Set(mockProducts.map((product) => product.category))]

export const categoryLabels = {
  all: 'Все категории',
  smartphones: 'Смартфоны',
  laptops: 'Ноутбуки',
  sneakers: 'Кроссовки',
  headphones: 'Наушники',
  smartwatches: 'Умные часы',
  tablets: 'Планшеты',
  cameras: 'Камеры',
  gaming: 'Игры',
  accessories: 'Аксессуары',
  monitors: 'Мониторы',
}
