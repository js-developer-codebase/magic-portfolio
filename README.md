# Next.js Creative Portfolio Website

A visually stunning and interactive portfolio website built with Next.js, featuring 3D elements, smooth animations, and a modern design. This project showcases a collection of creative works with a focus on user experience and aesthetic appeal.

## 🚀 Features

-   **3D Elements**: Integrated using `@react-three/fiber` and `@react-three/drei` for immersive visual experiences.
-   **Smooth Animations**: Powered by `framer-motion` for seamless page transitions and component interactions.
-   **Responsive Design**: Fully responsive layout built with **Tailwind CSS**, ensuring a great experience on all devices.
-   **Contact Form**: Functional contact form powered by **Web3Forms** with real-time validation using `react-hook-form`.
-   **Toast Notifications**: Elegant toast notifications using `sonner`.
-   **Dynamic Routing**: Utilizes Next.js App Router for efficient and dynamic page navigation.

## 🛠️ Tech Stack

-   **Framework**: [Next.js 14](https://nextjs.org/)
-   **Language**: JavaScript
-   **Styling**: [Tailwind CSS](https://tailwindcss.com/)
-   **Animations**: [Framer Motion](https://www.framer.com/motion/)
-   **3D Graphics**: [Three.js](https://threejs.org/), [React Three Fiber](https://docs.pmnd.rs/react-three-fiber), [React Three Drei](https://github.com/pmndrs/drei)
-   **Icons**: [Lucide React](https://lucide.dev/)
-   **Form Handling**: [React Hook Form](https://react-hook-form.com/)
-   **Email Service**: [Web3Forms](https://web3forms.com/)
-   **Notifications**: [Sonner](https://sonner.emilkowal.ski/)

## 📦 Getting Started

Follow these steps to set up the project locally:

### Prerequisites

Ensure you have the following installed:

-   [Node.js](https://nodejs.org/) (version 18 or higher recommended)
-   [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### Installation

1.  **Clone the repository:**

    ```bash
    git clone https://github.com/your-username/nextjs-creative-portfolio.git
    cd nextjs-creative-portfolio
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    # or
    yarn install
    ```

3.  **Run the development server:**

    ```bash
    npm run dev
    # or
    yarn dev
    ```

4.  **Open your browser:**

    Navigate to `http://localhost:3000` to see the application running.

## 📂 Project Structure

```bash
├── public/              # Static assets (images, models, etc.)
├── src/
│   ├── app/             # Next.js App Router pages and layouts
│   │   ├── (sub pages)/ # Grouped routes for specific pages
│   │   ├── data.js      # Static data for projects and links
│   │   ├── layout.js    # Root layout
│   │   └── page.js      # Home page
│   ├── components/      # Reusable React components
│   │   ├── contact/     # Contact form components
│   │   ├── projects/    # Project display components
│   │   └── ...
├── tailwind.config.js   # Tailwind CSS configuration
├── next.config.mjs      # Next.js configuration
└── package.json         # Project dependencies and scripts
```

## 🚀 Deployment

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out the [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.

## 📄 License

This project is licensed under the MIT License.
