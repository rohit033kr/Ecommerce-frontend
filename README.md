# E-Commerce Storefront (Frontend)

A responsive, full-featured storefront built with React and Vite, featuring product search and filtering, a Redis-backed cart synced via REST, Razorpay checkout with webhook-confirmed order tracking, and a complete admin dashboard for managing products, categories, orders, and low-stock alerts.

## Features

- **Auth**: JWT-based login/register with silent access-token refresh via Axios interceptors (no localStorage token exposure)
- **Product Catalog**: Search, category filtering, pagination, product detail pages with reviews
- **Cart & Checkout**: Live cart sync, Razorpay Checkout integration, post-payment order confirmation polling
- **Order History**: Status-tracked order timeline for customers
- **Admin Dashboard**: Product/category CRUD, order status management, refund triggering, low-stock alerts

## Tech Stack

React 18, Vite, Tailwind CSS v4, Zustand, React Router, Axios, Razorpay Checkout.js, Lucide Icons