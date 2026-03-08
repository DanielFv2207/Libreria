// Blockchain Implementation
class Block {
    constructor(index, data, previousHash = '') {
        this.index = index;
        this.date = new Date();
        this.data = data;
        this.previousHash = previousHash;
        this.hash = this.createHash();
    }
    createHash() {
        return CryptoJS.SHA256(this.index + this.date + JSON.stringify(this.data) + this.previousHash).toString();
    }
}

class Blockchain {
    constructor(genesis) {
        this.chain = [this.createFirstBlock(genesis)];
    }
    createFirstBlock(genesis) {
        return new Block(0, genesis);
    }
    getLastBlock() {
        return this.chain[this.chain.length - 1];
    }
    addBlock(data) {
        let prevBlock = this.getLastBlock();
        let block = new Block(prevBlock.index + 1, data, prevBlock.hash);
        this.chain.push(block);
    }
}

let calciCoin = new Blockchain('Info Genesis - Libreria');

// Book Data
let books = [
    { id: 1, title: "Ecos del Futuro", author: "Julian Drax", price: 24.99, category: "sci-fi", image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=800&q=80", type: "new" },
    { id: 2, title: "El Arte del Color", author: "Sofia Martini", price: 19.50, category: "design", image: "https://images.unsplash.com/photo-1541963463532-d68292c34b19?auto=format&fit=crop&w=800&q=80", type: "new" },
    { id: 3, title: "Sombras de Medianoche", author: "Marcus Thorne", price: 15.00, category: "mystery", image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=800&q=80", type: "used" },
    { id: 4, title: "Diseño Galáctico", author: "Elena Vance", price: 29.99, category: "design", image: "https://images.unsplash.com/photo-1532012197367-9d5974704952?auto=format&fit=crop&w=800&q=80", type: "new" },
    { id: 5, title: "Algoritmos del Alma", author: "Dr. Aris", price: 22.00, category: "sci-fi", image: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?auto=format&fit=crop&w=800&q=80", type: "new" },
    { id: 6, title: "Crónicas del Desierto", author: "Laila Ben", price: 18.25, category: "fiction", image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80", type: "used" },
    { id: 7, title: "Minimalismo Radical", author: "Kenji Sato", price: 21.99, category: "design", image: "https://images.unsplash.com/photo-1519789148337-40c0422d3282?auto=format&fit=crop&w=800&q=80", type: "new" },
    { id: 8, title: "Código Perpetuo", author: "Sarah Connor", price: 25.50, category: "sci-fi", image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=800&q=80", type: "new" },
    { id: 9, title: "El Silencio Blanco", author: "Erik Olsen", price: 14.00, category: "mystery", image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=800&q=80", type: "used" },
    { id: 10, title: "Visions of Utopia", author: "Ava Gray", price: 32.00, category: "fiction", image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80", type: "new" },
    { id: 11, title: "The Design Theory", author: "Paul Rand", price: 45.00, category: "design", image: "https://images.unsplash.com/photo-1589998059171-988d887df646?auto=format&fit=crop&w=800&q=80", type: "used" },
    { id: 12, title: "Ocean's Secret", author: "Marina Blue", price: 12.99, category: "fiction", image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=800&q=80", type: "used" },
    { id: 13, title: "The Final Frontier", author: "James Kirk", price: 19.99, category: "sci-fi", image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80", type: "new" },
    { id: 14, title: "London Fog", author: "Arthur Doyle", price: 15.50, category: "mystery", image: "https://images.unsplash.com/photo-1515549832467-8783363e19b6?auto=format&fit=crop&w=800&q=80", type: "used" },
    { id: 15, title: "Modern Architecture", author: "Le Corbusier", price: 55.00, category: "design", image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80", type: "new" },
    { id: 16, title: "Wilderness Guide", author: "Bear Grylls", price: 20.00, category: "fiction", image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=800&q=80", type: "used" },
    { id: 17, title: "Cyberpunk 2077", author: "Mike Pondsmith", price: 35.00, category: "sci-fi", image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80", type: "new" },
    { id: 18, title: "The Lost Key", author: "Nancy Drew", price: 10.99, category: "mystery", image: "https://images.unsplash.com/photo-1508919892451-4b8495bc4482?auto=format&fit=crop&w=800&q=80", type: "used" },
    { id: 19, title: "Typography Essentials", author: "Ellen Lupton", price: 28.00, category: "design", image: "https://images.unsplash.com/photo-1509021436665-8f07dbf5bf1d?auto=format&fit=crop&w=800&q=80", type: "new" },
    { id: 20, title: "Dune", author: "Frank Herbert", price: 24.99, category: "sci-fi", image: "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=800&q=80", type: "used" },
    { id: 21, title: "Life of Pi", author: "Yann Martel", price: 16.50, category: "fiction", image: "https://images.unsplash.com/photo-1491841550275-ad78c9135cae?auto=format&fit=crop&w=800&q=80", type: "new" },
    { id: 22, title: "Sherlock Holmes", author: "Conan Doyle", price: 18.00, category: "mystery", image: "https://images.unsplash.com/photo-1509021436665-8f07dbf5bf1d?auto=format&fit=crop&w=800&q=80", type: "used" },
    { id: 23, title: "Space Odyssey", author: "Arthur Clarke", price: 22.50, category: "sci-fi", image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=800&q=80", type: "new" },
    { id: 24, title: "The Silent Patient", author: "Alex Mi", price: 19.90, category: "mystery", image: "https://images.unsplash.com/photo-1543004471-240ce49a2a21?auto=format&fit=crop&w=800&q=80", type: "new" }
];

let cart = [];

// DOM Elements
const bookGrid = document.getElementById('book-grid');
const cartCount = document.querySelector('.cart-count');
const cartDrawer = document.getElementById('cart-drawer');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalElement = document.getElementById('cart-total');
const closeCartBtn = document.getElementById('close-cart');
const cartBtn = document.getElementById('cart-btn');
const sellModal = document.getElementById('sell-modal');
const sellForm = document.getElementById('sell-form');
const sellTrigger = document.getElementById('sell-book-trigger');
const closeModal = document.getElementById('close-modal');
const searchInput = document.getElementById('search-input');
const categoryFilter = document.getElementById('category-filter');

// Functions
function renderBooks(booksToRender = books) {
    bookGrid.innerHTML = '';
    if (booksToRender.length === 0) {
        bookGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: var(--text-muted); padding: 3rem;">No se encontraron libros que coincidan con tu búsqueda.</p>';
        return;
    }
    booksToRender.forEach(book => {
        const bookCard = document.createElement('div');
        bookCard.className = 'book-card';
        bookCard.style.animation = `fadeInUp 0.6s ease-out forwards`;
        bookCard.innerHTML = `
            <img src="${book.image}" alt="${book.title}" class="book-img">
            <div class="book-info">
                <span style="font-size: 0.7rem; color: ${book.type === 'used' ? '#059669' : '#4f46e5'}; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px;">${book.type === 'used' ? 'Usado' : 'Nuevo'}</span>
                <h3>${book.title}</h3>
                <p class="author">${book.author}</p>
                <div class="book-footer">
                    <span class="price">$${book.price.toFixed(2)}</span>
                    <button class="btn btn-primary" onclick="addToCart(${book.id})">Añadir</button>
                </div>
            </div>
        `;
        bookGrid.appendChild(bookCard);
    });
}

function addToCart(id) {
    const book = books.find(b => b.id === id);
    cart.push(book);
    updateCart();

    // Simple toast-like feedback
    const btn = event.target;
    const originalText = btn.innerText;
    btn.innerText = '¡Listo!';
    btn.style.background = '#059669';
    setTimeout(() => {
        btn.innerText = originalText;
        btn.style.background = '';
    }, 1500);
}

function updateCart() {
    cartCount.innerText = cart.length;
    renderCart();
}

function renderCart() {
    cartItemsContainer.innerHTML = '';
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;
        const itemEl = document.createElement('div');
        itemEl.className = 'cart-item';
        itemEl.innerHTML = `
            <img src="${item.image}" alt="${item.title}">
            <div class="cart-item-info">
                <h4>${item.title}</h4>
                <p>$${item.price.toFixed(2)}</p>
            </div>
            <button onclick="removeFromCart(${index})" style="background: none; border: none; color: #ef4444; cursor: pointer; margin-left: auto;">✕</button>
        `;
        cartItemsContainer.appendChild(itemEl);
    });

    cartTotalElement.innerText = total.toFixed(2);
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}

// Drawer Logic
cartBtn.addEventListener('click', () => {
    cartDrawer.classList.add('open');
});

closeCartBtn.addEventListener('click', () => {
    cartDrawer.classList.remove('open');
});

// Filtering Logic
function handleFilters() {
    const searchTerm = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;

    const filtered = books.filter(book => {
        const matchesSearch = book.title.toLowerCase().includes(searchTerm) ||
            book.author.toLowerCase().includes(searchTerm);

        let matchesCategory = true;
        if (selectedCategory === 'used') {
            matchesCategory = book.type === 'used';
        } else if (selectedCategory !== 'all') {
            matchesCategory = book.category === selectedCategory;
        }

        return matchesSearch && matchesCategory;
    });

    renderBooks(filtered);
}

searchInput.addEventListener('input', handleFilters);
categoryFilter.addEventListener('change', handleFilters);

// Modal Logic
sellTrigger.addEventListener('click', (e) => {
    e.preventDefault();
    sellModal.style.display = 'flex';
});

closeModal.addEventListener('click', () => {
    sellModal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === sellModal) {
        sellModal.style.display = 'none';
    }
});

// Sell Form Submission
sellForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const imageFile = document.getElementById('image-file').files[0];
    const reader = new FileReader();

    reader.onload = function (event) {
        const newBook = {
            id: Date.now(),
            title: document.getElementById('title').value,
            author: document.getElementById('author').value,
            price: parseFloat(document.getElementById('price').value),
            category: "fiction", // Default category for user uploads
            image: event.target.result,
            type: "used"
        };

        // Add book to the store
        books.unshift(newBook);
        renderBooks();
        sellForm.reset();
        sellModal.style.display = 'none';
        alert('¡Tu libro ha sido publicado exitosamente!');

        // Add transaction to the blockchain
        calciCoin.addBlock({
            type: 'SELL_BOOK',
            book: {
                id: newBook.id,
                title: newBook.title,
                author: newBook.author,
                price: newBook.price
            }
        });
        console.log("Blockchain updated:");
        console.log(JSON.stringify(calciCoin.chain, null, 2));
    };

    if (imageFile) {
        reader.readAsDataURL(imageFile);
    } else {
        alert('Por favor selecciona una imagen.');
    }
});

// Initial Render
renderBooks();
