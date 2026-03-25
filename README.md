# 📚 Book Card React App

## 📌 Overview

This is a simple and stylish **React application** that displays book details using reusable components.

Each book card shows:

* 📖 Book Title
* ✍ Author Name
* 💰 Price
* 🖼 Book Image
* 🟢 Price Status (Affordable / 🔴 Expensive)

---

## 🎯 Features

* Reusable **Book Component**
* Dynamic data using **props**
* Conditional styling (Expensive / Affordable)
* Attractive UI with modern CSS
* Image support using online links

---

## 🛠 Tech Stack

* React JS
* HTML5
* CSS3

---

## 📂 Project Structure

```
src/
│
├── components/
│   ├── Book.jsx
│   └── Book.css
│
├── App.jsx
└── main.jsx
```

---

## 🚀 How It Works

### 📌 Book Component Example

```
<Book 
  title="Atomic Habits" 
  author="James Clear" 
  price={720} 
  img="https://example.com/image.jpg"
/>
```

---

## 📌 Props Used

| Prop   | Description |
| ------ | ----------- |
| title  | Book name   |
| author | Author name |
| price  | Book price  |
| img    | Image URL   |

---

## 🎨 Conditional Styling

```
price > 500 ? "Expensive" : "Affordable"
```

* 🔴 Expensive → price > 500
* 🟢 Affordable → price ≤ 500

---

## 🖼 Image Handling

```
<img src={img} alt={title} />
```

* Images are loaded using **online URLs**
* Internet connection is required

---

## ▶️ How to Run

### 1. Install dependencies

```
npm install
```

### 2. Start the project

```
npm run dev
```

### 3. Open in browser

```
http://localhost:5173
https://react-day07-git-main-rooprcs-projects.vercel.app/
```

---

## 💡 Future Improvements

* Add search functionality 🔍
* Filter books by price 💰
* Use `map()` for dynamic rendering
* Add ratings ⭐
* Connect with backend API

---

## 👩‍💻 Author

Roopa Chinchewadi

---

## ⭐ Conclusion

This project helps understand:

* React Components
* Props
* Conditional Rendering
* Styling in React

---
