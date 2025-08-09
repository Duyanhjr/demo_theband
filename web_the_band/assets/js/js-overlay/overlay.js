const buyBtns = document.querySelectorAll('.js-buy-ticket');
const modal = document.querySelector('.modal');
const modalContainer = document.querySelector('.modal-container');
const closeModal = document.querySelector('.modal-close');
const closeModalBtn = document.querySelector('.modal-close-btn');

// Hàm nhận sự kiện
function openBuyTicket() {
    modal.classList.add('open')
}

function closeBuyTicket() {
    modal.classList.remove('open')
}

// Chạy vòng lặp qua từng nút
for (const buyBtn of buyBtns) {
    // listen event open modal
    buyBtn.addEventListener('click', openBuyTicket)
}

// Sự kiện click close btn
closeModal.addEventListener('click', closeBuyTicket);
closeModalBtn.addEventListener('click', closeBuyTicket);
modal.addEventListener('click', closeBuyTicket);

// Ngăn chặn sự kiện nổi bọt ra phần tử cha khi click vào phần tử con
modalContainer.addEventListener('click', function (event) {
    event.stopPropagation();
});