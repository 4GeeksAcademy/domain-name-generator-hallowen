
const nouns = [
    "spukhaus",
    "geister",
    "kürbis",
    "skelett",
    "fledermaus",
    "hexen",
    "zombie",
    "vampir",
    "grabstein",
    "gespenst"
];

const adjectives = [
    "gruselig",
    "dunkel",
    "unheimlich",
    "schrecklich",
    "furchterregend",
    "mysteriös",
    "verflucht",
    "blutrot",
    "nachtaktiv",
    "schaurig"
];

const extensions = [
    ".de",
    ".com",
    ".net",
];

const getAllPossibleDomains = () => {
    const domains = [];
    for (const noun of nouns) {
        for (const adjective of adjectives) {
            for (const extension of extensions) {
                domains.push(`${adjective}${noun}${extension}`);
            }
        }
    }
    return domains;
};

let allDomains = getAllPossibleDomains();

let domainsTableBody = document.querySelector("#domains-table tbody")

let domainsPeerPage = 10;

let currentPage = 0;

let limitPages = Math.floor(allDomains.length / domainsPeerPage);

const updateRows = (itemsPeerPage, skippedItems = 0) => {

    let skipped = skippedItems * currentPage;

    domainsTableBody.innerHTML = allDomains
        .slice(
            skipped, skipped + itemsPeerPage
        )
        .map((item, index) => `<tr>
            <th scope="row">${index + skipped + 1}</th>
            <td>${item}</td>
        </tr>`).join("")

}

updateRows(domainsPeerPage);

let amountSelect = document.querySelector("#amount-select");

amountSelect.addEventListener("change", (event) => {
    let selectedValue = parseInt(event.target.value);
    domainsPeerPage = selectedValue;
    currentPage = 0; // simplier reset to first page
    updateRows(selectedValue);
    updatePagination();
});


let btnPrev = document.querySelector("#btn-prev");
let btnNext = document.querySelector("#btn-next");

btnPrev.addEventListener("click", () => {
    if (currentPage > 0) {
        currentPage = currentPage - 1;
        updateRows(domainsPeerPage, domainsPeerPage)
    }
    updatePagination();
});

btnNext.addEventListener("click", () => {
    currentPage = currentPage + 1;
    updateRows(domainsPeerPage, domainsPeerPage)
    updatePagination();
});


const updatePagination = () => {
    limitPages = Math.floor(allDomains.length / domainsPeerPage);
    btnPrev.disabled = currentPage === 0;
    btnNext.disabled = currentPage >= limitPages - 1;

    const maxPagesToShow = 5;
    const startPage = Math.max(0, currentPage - Math.floor(maxPagesToShow / 2));
    const endPage = Math.min(limitPages, startPage + maxPagesToShow);
    const adjustedStartPage = Math.max(0, endPage - maxPagesToShow);

    const newPaginationElement = document.createElement("nav");
    newPaginationElement.setAttribute("aria-label", "Page navigation example");
    newPaginationElement.classList.add("col-auto");
    newPaginationElement.innerHTML = `
        <ul class="pagination">
            <li class="page-item">
                <button id="btn-prev" class="page-link" aria-label="Previous">
                <span aria-hidden="true">&laquo;</span>
                </button>
            </li>
            ${Array.from({ length: endPage - adjustedStartPage }, (_, i) => `<li class="page-item${adjustedStartPage + i === currentPage ? " active" : ""}"><a class="page-link" href="#">${adjustedStartPage + i + 1}</a></li>`).join("")}
            <li class="page-item">
                <button id="btn-next" class="page-link" aria-label="Next">
                <span aria-hidden="true">&raquo;</span>
                </button>
            </li>
        </ul>`;
    const oldPaginationElement = document.querySelector("nav[aria-label='Page navigation example']");
    oldPaginationElement.parentNode.replaceChild(newPaginationElement, oldPaginationElement);

    // re-assign buttons
    btnPrev = document.querySelector("#btn-prev");
    btnNext = document.querySelector("#btn-next");
    btnPrev.addEventListener("click", () => {
        if (currentPage > 0) {
            currentPage = currentPage - 1;
            updateRows(domainsPeerPage, domainsPeerPage)
        }
        updatePagination();
    });
    btnNext.addEventListener("click", () => {
        currentPage = currentPage + 1;
        updateRows(domainsPeerPage, domainsPeerPage)
        updatePagination();
    });
};

updatePagination();