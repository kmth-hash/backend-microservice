 # backend-microservice

 Quick local commands (PowerShell)

 1) Start local MongoDB (Docker)
 ```powershell
 docker run --name local-mongo -p 27017:27017 -d mongo:6.0
 ```
 - Runs a MongoDB container and exposes it on host port 27017.

 2) Install project dependencies
 ```powershell
 cd d:/Applications/Code/backend/backend-microservice/microservice
 npm install
 ```
 - Installs Node dependencies for the microservice.

 3) Start the service (production mode)
 ```powershell
 npm start
 ```
 - Runs the app (node src/app.js), which will connect to mongodb://localhost:27017/mydb by default.

 4) Start the service (dev with auto-reload)
 ```powershell
 npm run dev
 ```
 - Runs the app with nodemon for automatic restarts on code changes.

 5) Start with a custom Mongo URI (one-liner)
 ```powershell
 $env:MONGO_URI='mongodb://username:password@host:27017/dbname'; npm start
 ```
 - Sets MONGO_URI for the process and starts the app using that DB connection.

 6) Quick health check
 ```powershell
 Invoke-RestMethod -Uri http://localhost:3000/health -Method Get
 ```
 - Sends a GET request to /health and prints the JSON response.

 7) Build Docker image (optional)
 ```powershell
 cd d:/Applications/Code/backend/backend-microservice/microservice
 docker build -t my-microservice:latest .
 ```
 - Builds a Docker image named my-microservice:latest from the microservice folder.

 8) Run Docker container and point to host Mongo (optional)
 ```powershell
 docker run --name microservice -e MONGO_URI='mongodb://host.docker.internal:27017/mydb' -p 3000:3000 -d my-microservice:latest
 ```
 - Runs the container, exposing port 3000 and using host's MongoDB via host.docker.internal.

 Notes
 - `microservice/src/db.js` defaults to `mongodb://localhost:27017/mydb` for local testing.
 - If you need the full README with Docker/Kubernetes instructions, ask me to restore the extended version.
# backend-microservice

Start local MongoDB (Docker) 
