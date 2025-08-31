
# Tasky – Full Stack Task Management Solution

Tasky is a professional, production-ready task management application built with:
- **Backend:** .NET 9, Clean Architecture (Domain, Application, Infrastructure, API), MediatR, EF Core, FluentValidation
- **Frontend:** React 18, TypeScript, Vite, Tailwind CSS
- **Database:** SQL Server 2022 (Dockerized)
- **Orchestration:** Docker Compose

This repository contains everything you need to run, test, and deliver a modern full stack solution.


## Prerequisites
- [Docker](https://www.docker.com/get-started) (recommended for full stack/local delivery)
- [.NET 9 SDK](https://dotnet.microsoft.com/) (for local backend dev)
- [Node.js 18+ and npm](https://nodejs.org/) (for frontend dev)


## 🚀 Quick Start (Recommended: Docker Compose)

```sh
docker compose up --build
```

- API: http://localhost:5000
- SQL Server: localhost:11433 (user: sa, password: MyS3cureP@ssw0rd!)
- Frontend: http://localhost:5173 (or as shown in terminal)

This will start the backend API, SQL Server, and you can run the frontend in a separate terminal.


## Local Development (Advanced)

### Backend
1. Start SQL Server (Docker or local instance)
2. Apply migrations:
   ```sh
   dotnet ef database update -p Tasky.Infrastructure -s Tasky.Api
   ```
3. Run the API:
   ```sh
   dotnet run --project Tasky.Api
   ```
   - API runs at http://localhost:5172 (default) or as configured

### Frontend
1. Install dependencies:
   ```sh
   npm install
   ```
2. Start the dev server:
   ```sh
   npm run dev
   ```
   - Frontend runs at http://localhost:5173 (default)


## Frontend API base URL
Set your frontend to use: `http://localhost:5000/api`
This is already configured in the project for Docker Compose delivery.

## Architecture
- Clean Architecture (Domain, Application, Infrastructure, API)
- DDD, CQRS (MediatR), EF Core, FluentValidation
- Docker Compose for dev/test


## Production & Delivery Notes
- **Change all default passwords and secrets before production.**
- Review CORS, authentication, and environment variables for your deployment.
- Remove or secure any development/test data.
- For company delivery, provide this repository or a zipped copy, and include this README.
# TaskFlow - Professional Task Manager

---

## ✅ Delivery Checklist

- [x] Full stack runs with Docker Compose (API, DB, frontend)
- [x] Database migrations applied and schema up-to-date
- [x] API and frontend integration tested
- [x] README includes setup and run instructions
- [x] No sensitive data committed
- [x] All code and configs committed to version control

---
# TaskFlow - Professional Task Manager

A modern, responsive task management application built with React, TypeScript, and Tailwind CSS. Features a clean, professional interface perfect for managing tasks with status workflows.

## 🚀 Features

- **Task Management**: Create, update, and delete tasks with ease
- **Status Workflow**: Progress tasks through Pending → In Progress → Completed
- **Search & Filter**: Find tasks quickly with search and status filtering
- **Real-time Updates**: Immediate UI feedback with optimistic updates
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Professional UI**: Modern dark theme with gradients and animations
- **Ready for Backend**: Mock API layer prepared for easy .NET backend integration


## 🛠️ Tech Stack

- **Backend**: .NET 9, Clean Architecture, MediatR, EF Core, FluentValidation
- **Frontend**: React 18 + TypeScript, Vite, Tailwind CSS, Shadcn/ui, Lucide React
- **Database**: SQL Server 2022 (Docker)
- **Orchestration**: Docker Compose

## 📋 Task Interface

```typescript
interface Task {
  id: string;
  title: string;
  description: string;
  status: "Pending" | "InProgress" | "Completed";
  createdAt: string;
}
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd taskflow
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint

## 🏗️ Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # Shadcn/ui components
│   ├── TaskCard.tsx    # Individual task display
│   ├── TaskForm.tsx    # Task creation form
│   └── TaskList.tsx    # Task list with filtering
├── hooks/              # Custom React hooks
├── lib/                # Utility functions
│   └── api.ts          # Mock API functions
├── pages/              # Page components
├── types/              # TypeScript interfaces
└── index.css          # Global styles & design system
```

## 🎨 Design System

The application uses a custom design system built with:

- **Colors**: HSL-based semantic color tokens
- **Gradients**: Custom gradient definitions for branding
- **Typography**: Carefully crafted text hierarchy
- **Shadows**: Consistent shadow system
- **Animations**: Smooth transitions and micro-interactions


## 🔌 API Integration

The frontend is already integrated with the .NET backend API (`/api/tasks`). No further changes are needed for delivery.

## 📱 Responsive Design

- **Mobile First**: Optimized for mobile devices
- **Breakpoints**: Responsive grid layout for tablets and desktop
- **Touch Friendly**: Large tap targets and intuitive gestures

## ✨ Key Features

### Task Status Workflow
- **Pending** → **In Progress** → **Completed**
- Visual status indicators with icons and colors
- One-click status progression

### Search & Filtering
- Real-time search across title and description
- Filter by task status
- Task count summaries

### Professional UI
- Dark theme with purple/blue gradients
- Card-based layout with hover effects
- Smooth animations and transitions
- Loading states and error handling


## 🤝 Contributing

Contributions are welcome! Please fork the repository and open a pull request with your improvements.

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🎯 Future Enhancements

- [ ] Task due dates and reminders
- [ ] Task categories and tags
- [ ] User authentication
- [ ] Task assignments and collaboration
- [ ] Export/import functionality
- [ ] Advanced filtering and sorting
- [ ] Dark/light theme toggle
- [ ] Drag and drop task reordering

---

Built with ❤️ using modern web technologies. Ready for professional use and easy backend integration.
