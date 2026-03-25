import "./Book.css";

export default function Book({ title, author, price, img}) {
  return (
    <div className="book-card">
      <h2>{title}</h2>
      <img src={img}/>
      <p>✍ Author: {author}</p>
      <p>💰 Price: ₹{price}</p>

      <p className={price > 500 ? "expensive" : "affordable"}>
        {price > 500 ? "Expensive" : "Affordable"}
      </p>
    </div>
  );
}