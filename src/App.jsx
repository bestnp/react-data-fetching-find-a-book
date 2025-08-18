import { useState } from "react";
import "./App.css";

export default function App() {
  const [query, setQuery] = useState(""); 
  const [books, setBooks] = useState([]); 
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(""); 


  const handleSearch = async (e) => {
    e.preventDefault(); //
    if (!query.trim()) {
      setBooks([]);    
      setError("");
      return;
    }

    try {
      setLoading(true);
      setError("");
      const res = await fetch(
        `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(query)}`
      );
      const data = await res.json();

      const items = (data.items ?? []).map((b) => ({
        id: b.id,
        title: b.volumeInfo?.title ?? "No title",
        authors: b.volumeInfo?.authors ?? [],
        infoLink: b.volumeInfo?.infoLink ?? "#",
      }));

      setBooks(items);
    } catch (err) {
      setError("ไม่สามารถดึงข้อมูลได้ ลองใหม่อีกครั้ง");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App" style={{ maxWidth: 780, margin: "24px auto", padding: 16 }}>
      <h1>Find a Book</h1>


      <form onSubmit={handleSearch} style={{ display: "flex", gap: 8 }}>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="พิมพ์คำค้น เช่น react js"
          aria-label="Search books"
          style={{ flex: 1, padding: 8, fontSize: 16 }}
        />
        <button type="submit">Search</button>
      </form>


      {loading && <p style={{ marginTop: 12 }}>Loading…</p>}
      {error && <p style={{ marginTop: 12, color: "red" }}>{error}</p>}


      {books.length > 0 && !loading && (
        <ul style={{ marginTop: 16 }}>
          {books.map((b) => (
            <li key={b.id} style={{ marginBottom: 8 }}>
              <a href={b.infoLink} target="_blank" rel="noreferrer">
                {b.title}
              </a>
              {b.authors.length > 0 && <span> — {b.authors.join(", ")}</span>}
            </li>
          ))}
        </ul>
      )}

    
      {!loading && query.trim() && books.length === 0 && !error && (
        <p style={{ marginTop: 12 }}>ไม่พบหนังสือตามคำค้น</p>
      )}
    </div>
  );
}