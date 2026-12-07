# CareerSync

**A personalized job-opportunity tracker built with Spring Boot, React, and PostgreSQL.**

CareerSync helps users discover relevant job and internship opportunities from selected companies in one place. Instead of checking multiple company career pages manually, users can select companies, filter opportunities by experience level, and keep track of relevant openings.

## Features

- **Authentication:** Secure login and user authentication using Keycloak.
- **Company selection:** Choose companies from a centralized company catalogue.
- **Job opportunities:** Collect and display opportunities from company career pages.
- **Experience filtering:** Filter opportunities based on the required experience level.
- **Scheduled scraping:** Automatically check company career pages for new opportunities.
- **Personalized tracking:** Manage selected companies and keep track of relevant opportunities.

## Tech Stack

| Component | Technology |
|---|---|
| Frontend | React, TypeScript, Vite |
| Backend | Java, Spring Boot |
| Authentication | Keycloak, Spring Security |
| Database | PostgreSQL |
| ORM | Spring Data JPA, Hibernate |
| Web scraping | Jsoup |
| Deployment | Vercel, Render, Neon |

## Architecture

CareerSync follows a client-server architecture.

1. The React frontend provides the user interface and handles authentication.
2. Keycloak manages user authentication and issues access tokens.
3. The Spring Boot backend validates access tokens and handles application logic.
4. PostgreSQL stores company information, user-company relationships, and job opportunities.
5. A scheduled scraping service collects job data from supported company career pages.

```text
                  ┌──────────────────┐
                  │   React Frontend │
                  │  TypeScript/Vite │
                  └────────┬─────────┘
                           │
                  ┌────────▼─────────┐
                  │   Spring Boot    │
                  │     REST API     │
                  └──────┬─────┬─────┘
                         │     │
              ┌──────────▼┐   ┌▼────────────┐
              │ PostgreSQL│   │   Keycloak  │
              │  Database │   │Authentication│
              └───────────┘   └─────────────┘
```

## Getting Started

Follow these steps to run CareerSync locally.

### Prerequisites

Make sure you have the following installed:

- Java Development Kit (JDK)
- Maven
- Node.js and npm
- PostgreSQL
- Keycloak

### 1. Clone the repositories

```bash
git clone https://github.com/Raunak361/CareerSync.git
```

Clone the frontend repository into a separate directory as well, if it is maintained separately.

### 2. Configure the backend

Navigate to the backend project directory.

```bash
cd CareerSync
```

Configure the following in your Spring Boot application configuration or environment variables:

- PostgreSQL database connection
- Keycloak issuer URI
- Server port

Create a PostgreSQL database for CareerSync and provide the appropriate database credentials.

### 3. Start the backend

```bash
mvn spring-boot:run
```

The backend will start on the configured server port.

The default application port is `8080`.

### 4. Configure the frontend

Navigate to the frontend project directory.

Install the dependencies:

```bash
npm install
```

Configure the frontend environment variables for:

- Backend API base URL
- Keycloak server URL
- Keycloak realm
- Keycloak client ID

Make sure these values match your local backend and Keycloak configuration.

### 5. Start the frontend

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

## Project Structure

The project is organized into separate frontend and backend applications.

```text
CareerSync/
├── backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/
│   │   │   └── resources/
│   │   └── test/
│   └── pom.xml
│
└── frontend/
    ├── src/
    ├── public/
    ├── package.json
    └── vite.config.ts
```

The directory names above illustrate the logical structure. Adjust them to match the actual repository layout.

## API

The backend exposes REST endpoints for managing companies, user selections, and job opportunities.

The API is served under the `/api` context path.

| Endpoint | Purpose |
|---|---|
| `/api/companies/available` | Retrieve the available company catalogue |

Additional endpoints handle company selection, opportunity retrieval, and user-specific operations.

## Future Improvements

- Add more company career-page integrations.
- Improve job description parsing and duplicate detection.
- Introduce notifications for newly discovered opportunities.
- Add advanced filters for location, job type, and keywords.
- Improve automated testing and deployment workflows.

## Contributing

Contributions, suggestions, and bug reports are welcome.

If you would like to contribute:

1. Fork the repository.
2. Create a new branch for your changes.
3. Make your changes and test them.
4. Open a pull request with a clear description of the changes.

## License

This project is currently under development. A license will be added once the licensing terms are finalized.
