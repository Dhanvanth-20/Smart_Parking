Java Backend Usage

Overview
- Spring Boot application serving REST APIs for the Smart Rail QR Park project.
- Entry point: src/main/java/com/smartparking/App.java
- Sample endpoint: GET /api/welcome (see WelcomeController.java)
- Default port: 3020 (configured in src/main/resources/application.properties)

How it’s used
- Provides endpoints for parking slot operations (e.g., entry/exit, records) when enabled.
- Frontend (Vite React) can call backend via /api during development (Vite proxy can forward to http://localhost:3020).

Run locally
- Prerequisites: Java 17+, Maven 3.6+
- From this folder:
  1) mvn clean install
  2) mvn spring-boot:run
- App will start at: http://localhost:3020

Project layout
- src/main/java/...         Java source (controllers, services, models)
- src/main/resources/       Configuration (application.properties)
- src/test/java/...         Unit tests
- pom.xml                   Maven dependencies and build config

Notes
- Update database connection and other properties in application.properties as needed.
- Adjust ports by changing server.port in application.properties.
