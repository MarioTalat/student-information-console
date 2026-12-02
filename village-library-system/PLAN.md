
# Village Library Management System — Project Plan

## 1. Client and Requirements

**Client:** Village Library (fictional client)

**Purpose:** Create a simple information system to help library staff manage books, track borrowers, and monitor book availability.

### Requirements

- **R1 — Book Records:** Store at least six books. Each book must have a unique ID, title, author, category, borrower name, availability, borrowing count, and withdrawal status.
- **R2 — Add Books:** Staff can add books with valid information. Duplicate IDs and empty titles must be rejected.
- **R3 — Update Books:** Staff can update a book's title, author, category, and borrowing count using its ID.
- **R4 — Borrow Books:** Staff can lend an available book to a borrower and record the borrower's name. The borrowing count must increase by one.
- **R5 — Return Books:** Staff can return a borrowed book. Its availability must become true and its borrower name must be cleared.
- **R6 — Withdraw Books:** Staff can withdraw a book that is not currently borrowed. The record must remain in the system, but the book must no longer be available.
- **R7 — Search Books:** Find a book using its ID and return `null` when the ID does not exist.
- **R8 — Statistics:** Calculate the average borrowing count, most borrowed book, number of books in each category, and number of available books.
- **R9 — Display:** Display the complete book list and library statistics.
- **R10 — Never Break:** Invalid input, Cancel, empty values, unknown IDs, and extreme numbers must not crash the program or change data incorrectly.

## 2. Data Design

The system will use an array of book objects.

| Property | Type | Description |
|---|---|---|
| id | Number | Unique book ID |
| title | String | Book title |
| author | String | Author's name |
| category | String | Book category |
| borrowerName | String | Current borrower's name or empty string |
| available | Boolean | Whether the book is available |
| borrowCount | Number | Total borrowing count |
| withdrawn | Boolean | Whether the book has been withdrawn |

**Example book object:**

```javascript
{
    id: 101,
    title: "The Little Prince",
    author: "Antoine de Saint-Exupery",
    category: "Fiction",
    borrowerName: "",
    available: true,
    borrowCount: 5,
    withdrawn: false
}
```

**Book status rules:**

- Available: `available` is true, `withdrawn` is false, and `borrowerName` is empty.
- Borrowed: `available` is false, `withdrawn` is false, and `borrowerName` contains the borrower's name.
- Withdrawn: `available` is false and `withdrawn` is true.

## 3. Function List

### A. Helpers

- `findBookById(id)` — Find a book by ID; return `null` if not found.
- `validateBookData(...)` — Check book information before adding or updating.

### B. Actions

- `addBook(...)` — Add a new book after validation.
- `updateBook(...)` — Update an existing book after validation.
- `borrowBook(id, borrowerName)` — Lend an available book and increase its borrowing count.
- `returnBook(id)` — Return a borrowed book and make it available again.
- `withdrawBook(id)` — Withdraw a book that is not currently borrowed.

### C. Calculations

- `calculateAverageBorrowCount()` — Calculate the average borrowing count.
- `findMostBorrowedBook()` — Find the book with the highest borrowing count.
- `countBooksByCategory()` — Count books in each category.
- `countAvailableBooks()` — Count books available for borrowing.

### D. Display

- `displayBooks()` — Display all book records.
- `displayStatistics()` — Display library statistics.

### E. Handlers

- `handleAddBook()` — Ask for information and add a book.
- `handleUpdateBook()` — Ask for an ID and updated information.
- `handleBorrowBook()` — Ask for a book ID and borrower's name.
- `handleReturnBook()` — Ask for a book ID and return it.
- `handleWithdrawBook()` — Ask for an ID and confirm withdrawal.
- `handleShowBooks()` — Display all books.
- `handleShowStatistics()` — Display statistics.

## 4. Test Plan

The actual results will be filled in after running the tests.

| # | Test | Expected Result | Actual Result | Status |
|---|---|---|---|---|
| 1 | Display initial books | At least six books appear | Not tested | Not tested |
| 2 | Add a valid book | Book is added successfully | Not tested | Not tested |
| 3 | Add a duplicate ID | Addition is rejected | Not tested | Not tested |
| 4 | Add a book with an empty title | Addition is rejected | Not tested | Not tested |
| 5 | Add a book with a negative borrowing count | Addition is rejected | Not tested | Not tested |
| 6 | Cancel the add-book prompt | No book is added | Not tested | Not tested |
| 7 | Update an existing book | Book information changes | Not tested | Not tested |
| 8 | Update an unknown ID | Update is rejected | Not tested | Not tested |
| 9 | Cancel the update prompt | Original information remains | Not tested | Not tested |
| 10 | Borrow an available book | Book becomes borrowed and count increases | Not tested | Not tested |
| 11 | Borrow an unavailable book | Borrowing is rejected | Not tested | Not tested |
| 12 | Borrow with an empty borrower name | Borrowing is rejected | Not tested | Not tested |
| 13 | Return a borrowed book | Book becomes available and borrower name is cleared | Not tested | Not tested |
| 14 | Return a book that is not borrowed | Return is rejected | Not tested | Not tested |
| 15 | Withdraw an available book | Book becomes withdrawn and unavailable | Not tested | Not tested |
| 16 | Withdraw a borrowed book | Withdrawal is rejected | Not tested | Not tested |
| 17 | Search for an unknown ID | Function returns null | Not tested | Not tested |
| 18 | Calculate average borrowing count | Correct average is displayed | Not tested | Not tested |
| 19 | Find the most borrowed book | Correct book is displayed | Not tested | Not tested |
| 20 | Count books by category | Correct category totals appear | Not tested | Not tested |
| 21 | Test an empty library list | No crash; empty-list message appears | Not tested | Not tested |
| 22 | Enter text instead of a number | Invalid number is rejected | Not tested | Not tested |
| 23 | Enter an extremely large borrowing count | Invalid value is rejected | Not tested | Not tested |
| 24 | Cancel a borrow or return prompt | No data changes | Not tested | Not tested |

**Testing rule:** Perform every test. If a test fails, record the correction. At least one real bug discovered during testing must be explained in the final report.

## 5. Project Rules

- Use `const` and `let` correctly.
- Use meaningful camelCase names.
- Use template literals for messages.
- Validate information before changing data.
- Keep calculations separate from actions.
- Handle Cancel, empty input, invalid numbers, and unknown IDs safely.
- Use comments to explain each section of the code.
