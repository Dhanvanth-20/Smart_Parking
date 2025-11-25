# Smart Rail QR Park

A smart parking management system with QR code generation for railway stations.

## Features

- **QR Code Generation**: Generate QR codes for parking slots
- **Parking Management**: Track parking slots and availability
- **Receipt Generation**: Print parking receipts with QR codes
- **Real-time Updates**: Live parking status monitoring
- **Responsive Design**: Mobile-friendly interface

## Technologies Used

- **Frontend**: React, TypeScript, Vite, Tailwind CSS, shadcn-ui
- **Backend**: Spring Boot (Java), Maven
- **Database**: Supabase (PostgreSQL)
- **QR Generation**: QR code library integration

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- Java 17 or higher
- Maven 3.6+
- Supabase account (for database)

### Installation

1. **Clone the repository**
   ```sh
   git clone <YOUR_GIT_URL>
   cd smart-rail-qr-park
   ```

2. **Install frontend dependencies**
   ```sh
   npm install
   ```

3. **Set up backend**
   ```sh
   cd backend
   mvn clean install
   ```

4. **Configure Supabase**
   - Set up your Supabase project
   - Update database connection in backend/src/main/resources/application.properties
   - Run the migration scripts in db/sql/

5. **Start the development servers**

   **Backend** (in one terminal):
   ```sh
   cd backend
   mvn spring-boot:run
   ```
   Server will run on http://localhost:3020

   **Frontend** (in another terminal):
   ```sh
   npm run dev
   ```
   Frontend will run on http://localhost:8020

6. **Access the application**

   Open your browser and navigate to http://localhost:8020

## Project Structure

```
smart-rail-qr-park/
├── backend/                        # Spring Boot backend
│   ├── src/main/java/com/smartparking/
│   │   ├── App.java                # Main application class
│   │   └── WelcomeController.java  # REST API endpoints
│   ├── src/main/resources/
│   │   └── application.properties  # Configuration
│   └── pom.xml                     # Maven dependencies
├── src/                            # React frontend
│   ├── components/                 # Reusable UI components
│   ├── pages/                      # Page components
│   ├── integrations/supabase/      # Database integration
│   └── lib/                        # Utility functions
├── db/                             # Database artifacts
│   └── sql/                        # SQL migration files
└── README.md                       # Project documentation
```

## API Endpoints

- `GET /api/welcome` - Welcome message endpoint
- Additional endpoints for parking management

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.
