# 🏗️ Episode 03 – Laying the Foundation (Namaste React)

This episode focuses on the **core foundation of React**.  
Here we understand **JSX**, **React Elements**, **React Components**, and how modern React code actually works behind the scenes.

This episode is critical because everything in React builds on these concepts.

---

## 🚀 How to Run This Project

1. Make sure Node.js and npm are installed
2. Install dependencies (if using a bundler like Vite)
3. Start the development server

```bash
npm run dev
# or
npm start
````

---

## 🧠 What You Will Learn in This Episode

* What JSX really is
* React Element vs DOM Element
* React Element vs React Component
* Why JSX exists
* How JSX is converted to JavaScript
* Role of Babel
* Component composition
* Functional vs Class Components
* Security in React (XSS protection)

---

## 🌐 DOM Element vs React Element

### DOM Element

A real HTML element rendered directly in the browser.

```html
<h1>Hello World</h1>
```

---

### React Element

A **JavaScript object** that describes what should appear on the UI.

```js
const heading = React.createElement("h1", {}, "Namaste React");
```

React later converts this object into a real DOM element.

---

## ❌ Problem with React.createElement

* Hard to read
* Very verbose
* Not developer-friendly
* Difficult to maintain for large UIs

---

## ✨ JSX (JavaScript XML)

JSX is **NOT HTML**.
It is a syntax extension for JavaScript that makes React code readable and expressive.

```js
const heading = <h1>Namaste React</h1>;
```

---

## 📋 JSX Rules (Must Follow)

1. Single root element
2. Self-closing tags
3. camelCase attributes
4. Inline styles as objects
5. JavaScript inside `{}`

---

## 🔁 JSX Behind the Scenes

JSX:

```js
<h1 id="title">Namaste React</h1>
```

Converted by Babel into:

```js
React.createElement("h1", { id: "title" }, "Namaste React");
```

---

## 🔧 What is Babel?

Babel is a JavaScript compiler that:

* Converts JSX into JavaScript
* Converts modern JS into browser-compatible code

---

## 🧩 React Components

A **React Component** is a reusable function or class that returns JSX.

---

### Functional Component (Modern React)

```js
const Heading = () => {
  return <h1>Hello React</h1>;
};
```

---

### Class Component (Old Style)

```js
class Heading extends React.Component {
  render() {
    return <h1>Hello React</h1>;
  }
}
```

---

## 🔗 Component Composition

Using one component inside another.

```js
const Title = () => <h2>Title</h2>;

const Header = () => (
  <div>
    <Title />
    <h1>Main Heading</h1>
  </div>
);
```

---

## 🔐 Security in React (XSS Protection)

React automatically escapes data before rendering.

```js
const data = "<script>alert('hack')</script>";
<h1>{data}</h1>;
```

➡ Script is displayed as text, **not executed**.

---

## 📌 Key Takeaways

* JSX is JavaScript, not HTML
* Babel converts JSX into JS
* React Elements are objects
* Components are reusable UI blocks
* Functional components are preferred
* React is secure by default

---

## ✅ Episode 03 Status

✔ Foundation clear
✔ JSX mastered
✔ Components understood
✔ Ready for next episode 🚀
