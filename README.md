# Course Marketplace & E-Learning Platform 📚

A robust Full-Stack web application developed with **React** and **TypeScript**. This platform allows users to browse, filter, and purchase professional courses, featuring a sophisticated service layer that simulates real-world API interactions.

## 🚀 Key Features

* **User Authentication System:** Fully functional Login and Registration flow (Student/Mentor roles) with validation logic.
* **Advanced Course Catalog:** * Dynamic searching by title and description.
    * Category-based filtering (Development, Design, Data, Marketing, etc.).
* **Interactive Reviews:** User-generated ratings and detailed feedback system for each course.
* **Data Integration:** Combines internal mock data with external REST APIs (**JSONPlaceholder**).
* **Responsive UI/UX:** Designed with a focus on intuitive navigation and premium user experience.

## 🛠️ Technical Stack

* **Frontend:** React.js (Functional Components & Hooks).
* **Language:** TypeScript (Strict typing for Interfaces & API responses).
* **API Management:** Axios with a custom Service Layer architecture.
* **State Management:** React Hooks (`useState`, `useEffect`) and custom logic for data persistence.
* **Routing:** React Router for seamless page transitions and protected user areas.

## 🏗️ Architecture & Code Highlights

### **Service-Oriented Architecture**
The project features a dedicated `services` layer to handle all data logic, ensuring a clean separation of concerns:
* **Mock Backend:** Implemented using `Promises` and `setTimeout` to simulate network latency and asynchronous server behavior.
* **Type Safety:** Comprehensive interfaces for `User`, `Course`, and `Review` objects to ensure code reliability.
* **External API Consumption:** Fetching and mapping external customer data to internal data structures.