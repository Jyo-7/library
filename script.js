const myLibrary = [];

const newBook = document.querySelector(".new-book");
const userForm = document.querySelector(".form");
const dialog = document.querySelector(".book-dialog");
const cancelbtn = document.querySelector(".cancel");

function Book(title, author, pages, read){
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
}

Book.prototype.toggleReadStatus = function () {
    this.read = !this.read;
}

function addBooksToLibrary(title, author, pages, read){
    const book = new Book(title, author, pages, read);
    myLibrary.push(book);
}

function displayBooks(){
    const libContainer = document.querySelector(".container");
    libContainer.textContent = "";

    myLibrary.forEach(book => {
        const card = document.createElement("div");
        card.classList.add("book-card");

        card.innerHTML = `<h3>${book.title}</h3>
        <p>Author: ${book.author}</p>
        <p>Pages: ${book.pages}</p>
        <p>${book.read ? "Read" : "Not Read Yet"}</p>
        <button class="toggle-btn" data-id="${book.id}">Mark as Read</button>
        <button class="removebook" data-id="${book.id}">Remove</button>`;

        libContainer.appendChild(card);

    });
}

document.addEventListener("click", (e) => {
    const bookId = e.target.dataset.id;

    if (e.target.classList.contains("removebook")) {
        removeBook(bookId);
    }

    if (e.target.classList.contains("toggle-btn")) {
        toggleRead(bookId);
    }
});


function removeBook(id) {
  const index = myLibrary.findIndex(
    book => book.id === id
  );

  if (index !== -1) {
    myLibrary.splice(index, 1);
  }

  displayBooks();
}

function toggleRead(id){
  const book = myLibrary.find(
    b => b.id === id);

    if(book){
        book.toggleReadStatus();
        displayBooks();
    }
}

newBook.addEventListener("click",() => {
    dialog.showModal();
});


userForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const title = document.getElementById("title").value;
    const author = document.getElementById("author").value;
    const pages = document.getElementById("pages").value;
    const read = document.getElementById("read").checked;

    addBooksToLibrary(title, author, pages, read);
    displayBooks();
    userForm.reset();
    dialog.close();
})


cancelbtn.addEventListener("click", () => {
  userForm.reset();
  dialog.close();
});

addBooksToLibrary("Fairy Land", "Unknown", 20, false);
displayBooks();


