
# Responsive Dropdown with Modal Support

This small React project provides a custom dropdown component that adapts its behavior based on screen size. On mobile devices, it opens a full-screen modal for better usability. On larger screens, it behaves like a traditional dropdown.

## 🧩 Project Structure

The project includes 3 main components:

### 1. `useIsMobile.js`
A custom React hook that detects whether the current screen width is smaller than a given breakpoint (default: 768px).

**Usage:**
```js
const isMobile = useIsMobile(); // returns true or false
````

### 2. `ModalCmp.jsx`

A reusable modal component with support for:

* Adjustable width
* Optional scroll behavior
* Mobile-optimized design with drag-bar
* Close button for desktop view

**Props:**

* `isOpen`: boolean (required)
* `onClose`: function (required)
* `children`: ReactNode (required)
* `title`: string (optional)
* `width`: string (optional)
* `scroll`: boolean (optional, default `true`)

### 3. `Dropdown.jsx`

A responsive dropdown that:

* Uses `ModalCmp` on mobile
* Renders a list of options based on `itemsList`
* Calls `onSelect` when an item is clicked

**Props:**

* `title`: string
* `itemsList`: array of objects (`{ label, value }`)
* `onSelect`: function (called with selected item)

## 📦 Installation

```bash
npm install
# or
pnpm install
```

## 🚀 Usage

Import and use the `Dropdown` component in your app:

```jsx
<Dropdown
  title="Select City"
  itemsList={[
    { label: "Tehran", value: "tehran" },
    { label: "Isfahan", value: "isfahan" },
  ]}
  onSelect={(item) => console.log(item)}
/>
```

## ✅ Features

* Responsive design (mobile & desktop)
* Clean modal experience on small screens
* Reusable and customizable components
* Uses TailwindCSS for styling

## 📁 Dependencies

* React
* PropTypes
* TailwindCSS (assumed)
* `lucide-react` & `iconsax-reactjs` for icons

---

> Developed with ❤️ using React Hooks and modern JavaScript.
