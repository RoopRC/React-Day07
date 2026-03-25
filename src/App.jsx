import Book from "./components/Book";
import "./App.css"

export default function App() {
  return (
    <div className="app ">
      <h1 >📚 Book Library</h1>

      <div className="book-container">

<Book 
  title="Rich Dad Poor Dad" 
  author="Robert Kiyosaki" 
  price={550} 
  img="https://covers.openlibrary.org/b/id/10958339-L.jpg"
/>

<Book 
  title="Atomic Habits" 
  author="James Clear" 
  price={720} 
  img="https://covers.openlibrary.org/b/id/11153221-L.jpg"
/>

<Book 
  title="Think and Grow Rich" 
  author="Napoleon Hill" 
  price={480} 
  img="https://covers.openlibrary.org/b/id/8231856-L.jpg"
/>

<Book 
  title="The Power of Now" 
  author="Eckhart Tolle" 
  price={600} 
  img="https://covers.openlibrary.org/b/id/240726-L.jpg"
/>

<Book 
  title="Do Epic Shit" 
  author="Ankur Warikoo" 
  price={350} 
  img="https://covers.openlibrary.org/b/id/12620657-L.jpg"
/>

<Book 
  title="The Subtle Art of Not Giving a F*ck" 
  author="Mark Manson" 
  price={670} 
  img="https://covers.openlibrary.org/b/id/8370226-L.jpg"
/>

<Book 
  title="Wings of Fire" 
  author="A.P.J. Abdul Kalam" 
  price={400} 
  img="https://covers.openlibrary.org/b/id/10523338-L.jpg"
/>

<Book 
  title="Deep Work" 
  author="Cal Newport" 
  price={580} 
  img="https://covers.openlibrary.org/b/id/9259253-L.jpg"
/>

<Book 
  title="Zero to One" 
  author="Peter Thiel" 
  price={620} 
  img="https://covers.openlibrary.org/b/id/8375246-L.jpg"
/>

<Book 
  title="You Can Win" 
  author="Shiv Khera" 
  price={300} 
  img="https://covers.openlibrary.org/b/id/10210191-L.jpg"
/>
      </div>
    </div>
  );
}