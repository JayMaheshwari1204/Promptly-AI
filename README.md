#  Promptly-AI: A Full-Stack AI Chat Application

Promptly-AI is a modern, full-stack web application designed for engaging in real-time, intelligent conversations with an AI. It features a clean, responsive frontend built with React and a robust backend powered by Node.js and Express to deliver a seamless user experience.

---

## ✨ Features

* **Real-time Chat Interface:** Engage in seamless, dynamic conversations with an AI.
* **Responsive Design:** A fully responsive user interface that works perfectly on desktop and mobile devices.
* **Scalable Backend:** Built with Node.js and Express to handle API requests efficiently.
* **Clear Project Structure:** A well-organized monorepo with separate `frontend` and `backend` directories for easy maintenance and development.

---

## 💻 Tech Stack

The project is built using the MERN stack and other modern technologies:

* **Frontend:**
    * React.js
    * Vite
    * Tailwind CSS
* **Backend:**
    * Node.js
    * Express.js
* **Database:**
    * MongoDB (or your chosen database)
* **AI Integration:**
    * Connects to any generative AI API (Gemini, etc.)

---

## ⚙️ Getting Started

Follow these instructions to set up and run the project on your local machine.

### Prerequisites

Make sure you have the following installed on your system:
* [Node.js](https://nodejs.org/en/) (v18.x or higher)
* [npm](https://www.npmjs.com/) (or yarn)
* [MongoDB](https://www.mongodb.com/try/download/community) (make sure it's running)

### Installation & Setup

1.  **Clone the repository:**

2.  **Set up the Backend:**
    * Navigate to the backend directory:
        ```bash
        cd backend
        ```
    * Install the dependencies:
        ```bash
        npm install
        ```
    * Create a `.env` file in the `backend` folder and add your environment variables. It should look like this:
        ```env
        PORT=5000
        MONGO_URI=your_mongodb_connection_string
        AI_API_KEY=your_secret_api_key
        ```
    * Start the backend server:
        ```bash
        npm start
        ```
    The server will be running on `http://localhost:5000`.

3.  **Set up the Frontend:**
    * Open a **new terminal** and navigate to the frontend directory:
        ```bash
        cd frontend
        ```
    * Install the dependencies:
        ```bash
        npm install
        ```
    * Create a `.env.local` file in the `frontend` folder to connect to your backend API:
        ```env
        VITE_API_BASE_URL=http://localhost:5000
        ```
    * Start the frontend development server:
        ```bash
        npm run dev
        ```

4.  **Access the Application:**
    Open your web browser and go to `http://localhost:5173` (or the port specified by Vite) to see the application live.

---

## Author

* **Jay Maheshwari**
* GitHub: [JayMaheshwari1204](https://github.com/JayMaheshwari1204)