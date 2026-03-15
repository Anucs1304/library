const myLibrary = [];

function Book(title, author, pages, read) {
  this.id = crypto.randomUUID();
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read = read;
}

Book.prototype.toggleRead = function() {
  this.read = !this.read;
};

function addBookToLibrary(title, author, pages, read) {
  const book = new Book(title, author, pages, read);
  myLibrary.push(book);
}

function displayBooks() {
  const container = document.querySelector('.books-container');
  container.innerHTML = "";

  myLibrary.forEach(book => {
    const card = document.createElement('div');
    card.classList.add('book-card');
    card.dataset.id = book.id;

    card.innerHTML = `
      <h3>${book.title}</h3>
      <p><strong>Author:</strong> ${book.author}</p>
      <p><strong>Pages:</strong> ${book.pages}</p>
      <p><strong>Status:</strong> ${book.read ? "Read" : "Not read"}</p>

      <button class="toggle-read">Toggle Read</button>
      <button class="remove-book">Remove</button>
    `;

    container.appendChild(card);
  });
}

const dialog = document.querySelector('#bookDialog');
const form = document.querySelector('#bookForm');
const newBookBtn = document.querySelector('#newBookBtn');

newBookBtn.addEventListener('click', () => dialog.showModal());

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const title = document.querySelector('#title').value;
  const author = document.querySelector('#author').value;
  const pages = document.querySelector('#pages').value;
  const read = document.querySelector('#read').checked;

  addBookToLibrary(title, author, pages, read);
  displayBooks();

  dialog.close();
  form.reset();
});

document.addEventListener('click', (e) => {
  const card = e.target.closest('.book-card');
  if (!card) return;

  const id = card.dataset.id;

  if (e.target.classList.contains('remove-book')) {
    const index = myLibrary.findIndex(book => book.id === id);
    myLibrary.splice(index, 1);
    displayBooks();
  }

  if (e.target.classList.contains('toggle-read')) {
    const book = myLibrary.find(book => book.id === id);
    book.toggleRead();
    displayBooks();
  }
});
