import "./App.css";
import axios from "axios";
import { useState } from "react";

function App() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);

  const handleSearch = async () => {
    if (query === "") return;
    const res = await axios.get(
      `https://www.googleapis.com/books/v1/volumes?q=${query}`
    );
    setBooks(res.data.items || []);
  };

  return <div className="App">
          <div>
            <h1>Find a Book</h1>
          </div>
             <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="พิมพ์ชื่อหนังสือ"
      />
      <button onClick={handleSearch}>ค้นหา</button>
      <ul>
        {books.map((book) => (
          <li key={book.id}>
            {book.volumeInfo.title} - {book.volumeInfo.authors?.join(", ")}
          </li>
        ))}
      </ul>
        </div>;
}

export default App;
