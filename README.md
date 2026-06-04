ng # Employee Directory with Role-Based Access

## Project Overview

This is a full-stack Employee Directory application with role-based access control. Administrators can manage employee information (add, view, update, delete), while regular users can only view their own profile. The application features a Spring Boot backend with JWT-based security, an Angular frontend, and a CI/CD pipeline using Docker and GitHub Actions.

## Key Features

*   **Role-Based Access Control:** Differentiates between 'ADMIN' and 'USER' roles.
*   **Secure Authentication:** Utilizes JWT (JSON Web Tokens) for authenticating users and securing API endpoints.
*   **Employee Management:** Admins can perform CRUD operations on employee data.
*   **User Profile View:** Regular users can only view their specific employee profile.
*   **Data Relationships:** Employees are associated with departments.
*   **Dockerization:** Backend application packaged as a Docker image for easy deployment.
*   **CI/CD Pipeline:** Automated build and deployment using GitHub Actions to Docker Hub.

## Technologies Used

### Backend

*   **Framework:** Spring Boot
*   **Security:** Spring Security, JWT (JSON Web Tokens)
*   **Data Access:** Spring Data JPA
*   **Database:** H2 (in-memory for development), PostgreSQL (for production)
*   **Build Tool:** Gradle
*   **Language:** Java 17

### Frontend

*   **Framework:** Angular
*   **Routing:** Angular Router with Route Guards (`CanActivate`)
*   **HTTP Client:** `HttpClient` with HTTP Interceptors
*   **Language:** TypeScript
*   **Styling:** CSS

### DevOps

*   **Containerization:** Docker
*   **CI/CD:** GitHub Actions
*   **Container Registry:** Docker Hub

## Local Development Setup

### Prerequisites

Before you begin, ensure you have the following installed on your system:

*   **Java Development Kit (JDK):** Version 17 or higher
*   **Node.js:** Version 18 or higher (includes npm)
*   **Angular CLI:** Install globally using `npm install -g @angular/cli`
*   **Docker:** Docker Engine or Docker Desktop

### 1. Clone the Repository

If you haven't already, clone this repository to your local machine:

```bash
git clone <repository_url>
cd employee-directory
```

### 2. Backend Setup and Run

Navigate to the backend directory:

```bash
cd backend
```

**Database Configuration:**
By default, the application uses an H2 in-memory database for convenience during development. If you wish to use PostgreSQL, you'll need to update `src/main/resources/application.properties` with your PostgreSQL connection details:

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/employeedb
spring.datasource.username=your_username
spring.datasource.password=your_password
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
```

**Run the Backend:**

```bash
./gradlew bootRun
```

The backend server will start on `http://localhost:8080`.

### 3. Frontend Setup and Run

Open a new terminal and navigate to the frontend directory:

```bash
cd ../frontend
```

**Install Dependencies:**

```bash
npm install
```

**Run the Frontend:**

```bash
ng serve --open
```

The Angular development server will start, and the application will open in your default browser, typically at `http://localhost:4200`.

### 4. Initial User/Admin Creation

Since the application doesn't have a public registration form for administrators, you can create initial `USER` and `ADMIN` accounts using `curl` (or Postman) once the backend is running. These endpoints are temporarily accessible without authentication for initial setup.

*   **Register a regular user:**
    ```bash
    curl -X POST http://localhost:8080/api/auth/register \
    -H "Content-Type: application/json" \
    -d '{"username": "user", "password": "password"}'
    ```

*   **Register an admin user:**
    ```bash
    curl -X POST http://localhost:8080/api/auth/register-admin \
    -H "Content-Type: application/json" \
    -d '{"username": "admin", "password": "adminpassword"}'
    ```

After creating users, you can log in through the Angular application's login page (`http://localhost:4200/login`).

## Build Process

This section outlines how to build the individual components of the application.

### 1. Build Backend JAR

To create an executable JAR file for the Spring Boot backend:

```bash
cd backend
./gradlew clean bootJar
```

The JAR file will be generated in `backend/build/libs/`.

### 2. Build Frontend for Production

To create optimized static assets for the Angular frontend:

```bash
cd frontend
npm install # Ensure dependencies are installed
ng build --configuration production
```

The production-ready static files will be generated in `frontend/dist/frontend/browser/`.

## Deployment Process (Docker)

This section details how to containerize and deploy the backend application using Docker.

### 1. Build the Docker Image for Backend

Navigate to the `backend` directory where the `Dockerfile` is located:

```bash
cd backend
```

Build the Docker image. Replace `your-dockerhub-username` with your actual Docker Hub username:

```bash
docker build -t your-dockerhub-username/employee-directory-backend:latest .
```

This command builds the image and tags it.

### 2. Run the Docker Container

Once the image is built, you can run it as a Docker container:

```bash
docker run -p 8080:8080 your-dockerhub-username/employee-directory-backend:latest
```

This command maps port 8080 of your host to port 8080 inside the container, making the backend accessible at `http://localhost:8080`.

## CI/CD with GitHub Actions

The project includes a GitHub Actions workflow (`.github/workflows/ci.yml`) to automate the build and deployment process.

### Workflow Overview

The `ci.yml` workflow is triggered on every push to the `main` branch and performs the following steps:

1.  **Checkout Code:** Fetches the latest code from the repository.
2.  **Set up JDK & Node.js:** Configures the necessary Java and Node.js environments.
3.  **Build Spring Boot JAR:** Builds the backend application into an executable JAR.
4.  **Build Angular Frontend:** Builds the frontend application for production.
5.  **Log in to Docker Hub:** Authenticates with Docker Hub using provided secrets.
6.  **Docker Build & Push:** Builds the Docker image for the backend and pushes it to Docker Hub. This step only runs for pushes to the `main` branch.

### GitHub Secrets Configuration

For the **Docker Build & Push** step to succeed, you **must** configure the following secrets in your GitHub repository:

1.  Go to your GitHub repository.
2.  Navigate to `Settings` -> `Secrets and variables` -> `Actions`.
3.  Click `New repository secret` and add:
    *   **Name:** `DOCKER_USERNAME`
        *   **Value:** Your Docker Hub username.
    *   **Name:** `DOCKER_PASSWORD`
        *   **Value:** Your Docker Hub access token or password (it's highly recommended to use an access token instead of your password for security reasons).

Once these secrets are set, any push to the `main` branch will trigger the workflow, automating your build and Docker image deployment.
