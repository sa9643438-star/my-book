let currentPage = 1;

const totalPages = 103;

const book = document.getElementById("book");
const pageNumber = document.getElementById("pageNumber");

function showPage() {

    book.innerHTML = "";

    const img = document.createElement("img");

    img.className = "page";

    img.src = "Pages/page-" +
        String(currentPage).padStart(3, "0") +
        ".jpg";

    img.alt = "Book Page " + currentPage;

    book.appendChild(img);

    pageNumber.textContent =
        "Page " + currentPage + " / " + totalPages;
}

function nextPage() {

    if (currentPage < totalPages) {

        const page = document.querySelector(".page");

        if (page) {
            page.classList.add("flip-next");
        }

        setTimeout(function () {

            currentPage++;

            showPage();

        }, 300);
    }
}

function previousPage() {

    if (currentPage > 1) {

        const page = document.querySelector(".page");

        if (page) {
            page.classList.add("flip-prev");
        }

        setTimeout(function () {

            currentPage--;

            showPage();

        }, 300);
    }
}

showPage();