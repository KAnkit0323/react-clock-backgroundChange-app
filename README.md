# React Live Clock App ⏰

A simple **React application built with Vite** that displays a **real-time digital clock** and allows users to dynamically change the background color of the clock using input.

This project demonstrates the usage of important **React Hooks like `useState` and `useEffect`**.

---

## 🚀 Features

* ⏰ Real-time digital clock
* 🎨 Dynamic background color change
* ⚛️ Built using React functional components
* 🔄 Automatic clock update every second
* 🧠 Demonstrates React Hooks (`useState`, `useEffect`)
* ⚡ Fast development with Vite

---

## 🛠️ Technologies Used

* React
* Vite
* JavaScript (ES6+)
* CSS

---

## 📂 Project Structure

```
react-clock-app
│
├── src
│   ├── App.jsx
│   ├── Clock.jsx
│   ├── App.css
│
├── public
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## ⚙️ How It Works

The application consists of two main components:

### 1️⃣ App Component

* Handles user input
* Stores the color entered by the user
* Passes the color as a **prop** to the Clock component

Example:

```javascript
<Clock color={text} />
```

---

### 2️⃣ Clock Component

The Clock component:

* Uses **`useState`** to store the current time
* Uses **`useEffect`** with `setInterval` to update the time every second
* Displays the current system time using:

```javascript
time.toLocaleTimeString()
```

---

## ⏱️ React Hooks Used

### useState

Used for storing:

* Current time
* Input value from the user

Example:

```javascript
const [time, setTime] = useState(new Date());
```

---

### useEffect

Used to create a timer that updates every second.

Example:

```javascript
useEffect(() => {
  const timer = setInterval(() => {
    setTime(new Date());
  }, 1000);

  return () => clearInterval(timer);
}, []);
```

---

## ▶️ How to Run the Project

Clone the repository:

```
git clone https://github.com/your-username/react-clock-app.git
```

Go to the project folder:

```
cd react-clock-app
```

Install dependencies:

```
npm install
```

Start the development server:

```
npm run dev
```

Open the browser at:

```
http://localhost:5173
```

---

## 📸 Example Usage

1. Enter a color name in the input field
2. The clock background changes to that color
3. The clock updates automatically every second

Example colors you can try:

* red
* blue
* yellow
* green
* orange

---

## 👨‍💻 Author

**Ankit K. Meel**

---

⭐ If you like this project, consider giving it a star on GitHub!
