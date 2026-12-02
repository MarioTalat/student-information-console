const books = [
    {
        id: 101,
        title: "The Little Prince",
        author: "Antoine de Saint-Exupery",
        category: "Fiction",
        borrowerName: "",
        available: true,
        borrowCount: 5,
        withdrawn: false
    },
    {
        id: 102,
        title: "Harry Potter",
        author: "J.K. Rowling",
        category: "Fantasy",
        borrowerName: "",
        available: true,
        borrowCount: 12,
        withdrawn: false
    },
    {
        id: 103,
        title: "Atomic Habits",
        author: "James Clear",
        category: "Self-Help",
        borrowerName: "John",
        available: false,
        borrowCount: 8,
        withdrawn: false
    },
    {
        id: 104,
        title: "The Alchemist",
        author: "Paulo Coelho",
        category: "Fiction",
        borrowerName: "",
        available: true,
        borrowCount: 10,
        withdrawn: false
    },
    {
        id: 105,
        title: "Clean Code",
        author: "Robert C. Martin",
        category: "Technology",
        borrowerName: "",
        available: false,
        borrowCount: 15,
        withdrawn: true
    },
    {
        id: 106,
        title: "Rich Dad Poor Dad",
        author: "Robert Kiyosaki",
        category: "Finance",
        borrowerName: "",
        available: true,
        borrowCount: 7,
        withdrawn: false
    }
];

const output = document.getElementById("output");

function findBookById(id) {
    const book = books.find(book => book.id === id);

    if (book === undefined) {
        return null;
    }

    return book;
}

function validateBookData(id, title, author, category, borrowCount) {

    if (!Number.isInteger(id) || id <= 0) {
        return "Book ID must be a positive whole number.";
    }

    if (typeof title !== "string" ||
        typeof author !== "string" ||
        typeof category !== "string") {
        return "Book information must be text.";
    }

    if (title.trim() === "") {
        return "Book title cannot be empty.";
    }

    if (author.trim() === "" || category.trim() === "") {
        return "Author and category cannot be empty.";
    }

    if (!Number.isInteger(borrowCount) ||
        borrowCount < 0 ||
        borrowCount > 100000) {
        return "Borrowing count must be between 0 and 100000.";
    }

    return "";
}

function displayBooks() {

    if (books.length === 0) {
        output.textContent = "The library has no books.";
        return;
    }

    let message = "VILLAGE LIBRARY BOOK LIST\n\n";

    books.forEach(book => {

        let status = "Available";

        if (book.withdrawn) {
            status = "Withdrawn";
        } else if (!book.available) {
            status = "Borrowed";
        }

        message += `ID: ${book.id}\n`;
        message += `Title: ${book.title}\n`;
        message += `Author: ${book.author}\n`;
        message += `Category: ${book.category}\n`;
        message += `Borrower: ${book.borrowerName || "None"}\n`;
        message += `Status: ${status}\n`;
        message += `Borrowing Count: ${book.borrowCount}\n`;
        message += "--------------------------\n";
    });

    output.textContent = message;
}

function displayStatistics() {

    if (books.length === 0) {
        output.textContent = "No statistics available. The library is empty.";
        return;
    }

    const average = calculateAverageBorrowCount();
    const mostBorrowed = findMostBorrowedBook();
    const leastBorrowed = findLeastBorrowedBook();
    const categoryCounts = countBooksByCategory();
    const availableCount = countAvailableBooks();

    let message = "LIBRARY STATISTICS\n\n";

    message += `Total Books: ${books.length}\n`;
    message += `Available Books: ${availableCount}\n`;
    message += `Average Borrowing Count: ${average.toFixed(2)}\n`;

    message += `Most Borrowed Book: ${mostBorrowed.title}\n`;
    message += `Borrowing Count: ${mostBorrowed.borrowCount}\n`;

    message += `Least Borrowed Book: ${leastBorrowed.title}\n`;
    message += `Borrowing Count: ${leastBorrowed.borrowCount}\n`;

    message += "\nBOOKS BY CATEGORY\n";

    for (const category in categoryCounts) {
        message += `${category}: ${categoryCounts[category]}\n`;
    }

    output.textContent = message;
}

function calculateAverageBorrowCount() {

    if (books.length === 0) {
        return 0;
    }

    let total = 0;

    books.forEach(book => {
        total += book.borrowCount;
    });

    return total / books.length;
}

function findMostBorrowedBook() {

    if (books.length === 0) {
        return null;
    }

    let mostBorrowed = books[0];

    books.forEach(book => {

        if (book.borrowCount > mostBorrowed.borrowCount) {
            mostBorrowed = book;
        }
    });

    return mostBorrowed;
}

function findLeastBorrowedBook() {

    if (books.length === 0) {
        return null;
    }

    let leastBorrowed = books[0];

    books.forEach(book => {

        if (book.borrowCount < leastBorrowed.borrowCount) {
            leastBorrowed = book;
        }
    });

    return leastBorrowed;
}

function countBooksByCategory() {

    const categoryCounts = {};

    books.forEach(book => {

        if (categoryCounts[book.category] === undefined) {
            categoryCounts[book.category] = 0;
        }

        categoryCounts[book.category]++;
    });

    return categoryCounts;
}

function countAvailableBooks() {

    let total = 0;

    books.forEach(book => {

        if (book.available && !book.withdrawn) {
            total++;
        }
    });

    return total;
}

function addBook(id, title, author, category) {

    const existingBook = findBookById(id);

    if (existingBook !== null) {
        return "Error: This book ID already exists.";
    }

    const error = validateBookData(id, title, author, category, 0);

    if (error !== "") {
        return `Error: ${error}`;
    }

    books.push({
        id: id,
        title: title.trim(),
        author: author.trim(),
        category: category.trim(),
        borrowerName: "",
        available: true,
        borrowCount: 0,
        withdrawn: false
    });

    return `Success: "${title}" was added to the library.`;
}

function updateBook(id, title, author, category, borrowCount) {

    const book = findBookById(id);

    if (book === null) {
        return "Error: Book ID not found.";
    }

    const error = validateBookData(
        id, title, author, category, borrowCount
    );

    if (error !== "") {
        return `Error: ${error}`;
    }

    book.title = title.trim();
    book.author = author.trim();
    book.category = category.trim();
    book.borrowCount = borrowCount;

    return `Success: Book ${id} was updated.`;
}

function borrowBook(id, borrowerName) {

    const book = findBookById(id);

    if (book === null) {
        return "Error: Book ID not found.";
    }

    if (book.withdrawn || !book.available) {
        return "Error: This book is not available.";
    }

    if (typeof borrowerName !== "string" ||
        borrowerName.trim() === "") {
        return "Error: Borrower name cannot be empty.";
    }

    if (book.borrowCount >= 100000) {
        return "Error: Maximum borrowing count reached.";
    }

    book.borrowerName = borrowerName.trim();
    book.available = false;
    book.borrowCount++;

    return `Success: "${book.title}" was borrowed by ${borrowerName.trim()}.`;
}

function returnBook(id) {

    const book = findBookById(id);

    if (book === null) {
        return "Error: Book ID not found.";
    }

    if (book.available || book.withdrawn) {
        return "Error: This book is not currently borrowed.";
    }

    book.borrowerName = "";
    book.available = true;

    return `Success: "${book.title}" was returned.`;
}

function withdrawBook(id) {

    const book = findBookById(id);

    if (book === null) {
        return "Error: Book ID not found.";
    }

    if (book.withdrawn) {
        return "Error: This book is already withdrawn.";
    }

    if (!book.available) {
        return "Error: Return the borrowed book before withdrawing it.";
    }

    book.available = false;
    book.withdrawn = true;

    return `Success: "${book.title}" was withdrawn.`;
}

function showMessage(message) {
    output.textContent = message;
}

function handleAddBook() {

    const idInput = prompt("Enter book ID:");

    if (idInput === null) return;

    const title = prompt("Enter book title:");

    if (title === null) return;

    const author = prompt("Enter author name:");

    if (author === null) return;

    const category = prompt("Enter book category:");

    if (category === null) return;

    const id = idInput.trim() === "" ? NaN : Number(idInput);

    showMessage(addBook(id, title, author, category));
}

function handleUpdateBook() {

    const idInput = prompt("Enter the book ID to update:");

    if (idInput === null) return;

    const title = prompt("Enter the new title:");

    if (title === null) return;

    const author = prompt("Enter the new author:");

    if (author === null) return;

    const category = prompt("Enter the new category:");

    if (category === null) return;

    const countInput = prompt("Enter the new borrowing count:");

    if (countInput === null) return;

    const id = idInput.trim() === "" ? NaN : Number(idInput);
    const borrowCount = countInput.trim() === "" ? NaN : Number(countInput);

    showMessage(
        updateBook(id, title, author, category, borrowCount)
    );
}

function handleBorrowBook() {

    const idInput = prompt("Enter the book ID to borrow:");

    if (idInput === null) return;

    const borrowerName = prompt("Enter borrower's name:");

    if (borrowerName === null) return;

    const id = idInput.trim() === "" ? NaN : Number(idInput);

    showMessage(borrowBook(id, borrowerName));
}

function handleReturnBook() {

    const idInput = prompt("Enter the book ID to return:");

    if (idInput === null) return;

    const id = idInput.trim() === "" ? NaN : Number(idInput);
    const book = findBookById(id);

    if (book === null) {
        showMessage("Error: Book ID not found.");
        return;
    }

    const confirmed = confirm(
        `Do you want to return "${book.title}"?`
    );

    if (!confirmed) {
        showMessage("Return cancelled. No changes were made.");
        return;
    }

    showMessage(returnBook(id));
}

function handleWithdrawBook() {

    const idInput = prompt("Enter the book ID to withdraw:");

    if (idInput === null) return;

    const id = idInput.trim() === "" ? NaN : Number(idInput);
    const book = findBookById(id);

    if (book === null) {
        showMessage("Error: Book ID not found.");
        return;
    }

    const confirmed = confirm(
        `Are you sure you want to withdraw "${book.title}"?`
    );

    if (!confirmed) {
        showMessage("Withdrawal cancelled. No changes were made.");
        return;
    }

    showMessage(withdrawBook(id));
}

function handleShowBooks() {
    displayBooks();
}

function handleShowStatistics() {
    displayStatistics();
}

document.getElementById("showBooksButton").onclick = handleShowBooks;
document.getElementById("addBookButton").onclick = handleAddBook;
document.getElementById("updateBookButton").onclick = handleUpdateBook;
document.getElementById("borrowBookButton").onclick = handleBorrowBook;
document.getElementById("returnBookButton").onclick = handleReturnBook;
document.getElementById("withdrawBookButton").onclick = handleWithdrawBook;
document.getElementById("statisticsButton").onclick = handleShowStatistics;
