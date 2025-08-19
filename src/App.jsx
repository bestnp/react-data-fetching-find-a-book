import "./App.css";
import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [searchValue, setSearchValue] = useState("");
  const [books, setBooks] = useState([]);

  const handleSearchChange = (event) => {
    setSearchValue(event.target.value);
  };

  useEffect(() => {
    const fetchBooks = async () => {
      if (searchValue.trim() === "") return;

      try {
        const response = await axios.get(
          `https://www.googleapis.com/books/v1/volumes?q=${searchValue}`
        );
        const bookTitles = response.data.items.map(
          (item) => item.volumeInfo.title
        );
        setBooks(bookTitles);
      } catch (error) {
        console.error("Error fetching books:", error);
      }
    };

    fetchBooks();
  }, [searchValue]);

  return (
    <div className="App">
      <h1>Find a Book</h1>
      <input
        type="search"
        placeholder="Search for a book..."
        value={searchValue}
        onChange={handleSearchChange}
      />
      <ul>
        {books.map((title, index) => (
          <li key={index}>{title}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
