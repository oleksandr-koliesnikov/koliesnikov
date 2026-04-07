function openModal(imageSrc) {
  const modal = document.getElementById("certificateModal");
  const modalImage = document.getElementById("modalImage");

  modal.style.display = "block";
  modalImage.src = `img/certificates/${imageSrc}`;

  // Добавляем обработчик для закрытия модального окна
  setTimeout(() => {
    document.addEventListener("click", closeModalOnClick);
  }, 100); // Небольшая задержка для предотвращения мгновенного закрытия
}

function closeModal() {
  const modal = document.getElementById("certificateModal");
  modal.style.display = "none";

  // Удаляем обработчик события
  document.removeEventListener("click", closeModalOnClick);
}

function closeModalOnClick(event) {
  const modal = document.getElementById("certificateModal");
  const modalImage = document.getElementById("modalImage");

  // Проверяем, что клик был не по изображению и не по самому модальному окну
  if (!modal.contains(event.target) || event.target === modal) {
    closeModal();
  }
}