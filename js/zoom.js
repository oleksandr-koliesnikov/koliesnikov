// Получаем все изображения слайдов и контейнер для увеличенного изображения
const slides = document.querySelectorAll('.swiper-slide img');
const zoomContainer = document.getElementById('zoom-container');
const zoomedImg = document.getElementById('zoomed-img');

// Добавляем обработчики событий для каждого изображения
slides.forEach((img) => {
  img.addEventListener('click', () => {
    zoomedImg.src = img.src; // Копируем URL изображения
    zoomContainer.style.display = 'flex'; // Показываем увеличенное изображение
  });
});

// Закрытие увеличенного изображения при клике на контейнер
zoomContainer.addEventListener('click', () => {
  zoomContainer.style.display = 'none';
});