"use strict";

// element toggle function
const elementToggleFunc = function (elem) {
    elem.classList.toggle("active");
};

// sidebar variables
const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");

// sidebar toggle functionality for mobile
sidebarBtn.addEventListener("click", function () {
    elementToggleFunc(sidebar);
});


// contact form variables
const form = document.querySelector("[data-form]");
const formInputs = document.querySelectorAll("[data-form-input]");
const formBtn = document.querySelector("[data-form-btn]");

// add event to all form input field
for (let i = 0; i < formInputs.length; i++) {
    formInputs[i].addEventListener("input", function () {
        // check form validation
        if (form.checkValidity()) {
            formBtn.removeAttribute("disabled");
        } else {
            formBtn.setAttribute("disabled", "");
        }
    });
}

// page navigation variables
const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");

// add event to all nav link
for (let i = 0; i < navigationLinks.length; i++) {
    navigationLinks[i].addEventListener("click", function () {

        // 1. Xóa class 'active' khỏi tất cả các nút và các trang
        for (let j = 0; j < navigationLinks.length; j++) {
            navigationLinks[j].classList.remove("active");
        }
        for (let j = 0; j < pages.length; j++) {
            pages[j].classList.remove("active");
        }

        // 2. Thêm class 'active' vào đúng nút được bấm và trang tương ứng
        const clickedLinkText = this.innerHTML.toLowerCase();
        this.classList.add("active");

        for (let j = 0; j < pages.length; j++) {
            if (clickedLinkText === pages[j].dataset.page.toLowerCase()) {
                pages[j].classList.add("active");
                window.scrollTo(0, 0);
            }
        }

    });
}


document.getElementById("myForm").addEventListener("submit", function (event) {
    event.preventDefault(); // Ngăn chuyển trang

    var form = event.target;
    var data = new FormData(form); // Lấy dữ liệu từ form

    // Gửi yêu cầu AJAX đến Formspree
    fetch("https://formspree.io/f/mrbgbpeb", {
        method: "POST",
        body: data,
        headers: {
            'Accept': 'application/json'
        }
    }).then(function (response) {
        if (response.ok) {
            // Hiển thị thông báo thành công
            document.getElementById("successMessage").style.display = "block";
            form.reset(); // Xóa dữ liệu trong form sau khi gửi thành công
        } else {
            alert("Đã có lỗi xảy ra khi gửi tin nhắn. Vui lòng thử lại.");
        }
    }).catch(function (error) {
        alert("Đã có lỗi: " + error.message);
    });
});