# CPUs SQL

## Table of Contents

- [About](#about)
- [ENV variables](#env-variables)
- [Setup](#setup)
- [Usage](#usage)
- [Docker](#docker)
- [CRUD Operations](#crud-operations)
- [Tests](#tests)
  - [Integration tests](#integration-tests)
  - [E2E (Cypress)](#e2e-cypress)


## About

A React frontend with an Express + Sequelize server fullstack application. Build with TypeScript.
CPUs SQL displays a list with your favorite CPUs specifications, you can add, remove and customize your own personal list of processors.

- [Live demo available on Render⇗](https://cpus-sql.onrender.com)

- Container image Available on the Docker Hub
  ```bash
  docker pull rafaeltorok/cpus-sql:latest
  ```


### Screenshots

<div style="display: flex; gap: 1rem;">
  <img src="./img/web-ui.png" alt="CPUs SQL Web UI" height="350"/>
  <img src="./img/data-table.png" alt="CPU data table" height="350"/>
</div>


## ENV variables

The following variables are required inside of `./server/.env`
```conf
DATABASE_URL=postgres://<username>:<password>@<hostname>:<port>/<database_name>
TEST_DATABASE_URL=postgres://<username>:<password>@<hostname>:<port>/<database_name>
E2E_DATABASE_URL=postgres://<username>:<password>@<hostname>:<port>/<database_name>
PORT=3001
DATABASE_SSL=true
```

- The `DATABASE_SSL` variable should be set to `false` when running on Docker networks.


## Setup

- Enter the server folder
  ```bash
  cd ./server
  ```

- Install dependencies
  ```bash
  npm install
  ```

- Enter the client folder
  ```bash
  cd ./client
  ```

- Install dependencies
  ```bash
  npm install
  ```


## Usage

### Backend

- **Production** mode (serves a static build of the frontend)

  - **Compile** the backend code into JavaScript
    ```bash
    npm run tsc
    ```
  
  - **Start** the server
    ```bash
    npm run start
    ```

  - Access the Web UI on http://localhost:3001

- **Development** mode (enables hot reloading of files)
  ```bash
  npm run dev
  ```

- HTTP requests on http://localhost:3001/api

### Frontend

- Start the frontend
  ```bash
  npm run dev
  ```

- Access the Web UI on http://localhost:5173



## Docker

### Production build

- Containerized build of the compiled backend server code.

- Serves a static build of the frontend through Express.

Navigate to the server folder
```bash
cd ./server
```

Build the Docker image
```bash
docker build -f ./prod.Dockerfile -t cpus-sql .
```

Start the container
```bash
docker run --name cpus-sql -p 3001:3001 --env-file=./.env cpus-sql
```


### Development Compose orchestration

- Supports hot reloading of files for both Frontend and Backend.

- Uses Nginx as a reverse proxy.

- Requires the `node_modules` dependencies folders to be present within the Host filesystem.


#### Steps

1. Install the necessary dependencies for both frontend and backend
    ```bash
    cd ./client && npm install
    ```

    ```bash
    cd ./server && npm install
    ```

2. Start the Docker Compose orchestration
    ```bash
    docker compose -f ./docker-compose.dev.yml up --build
    ```

3. Access on

    - Web UI access on http://localhost:8000

    - API requests on http://localhost:8000/api

4. Cleanup
    ```bash
    docker compose -f ./docker-compose.dev.yml down -v
    ```

#### Database access via Client UI

Access the database with the following credentials

- Username: `admin`
- Password: `admin`
- Database: `data`
- Port: `5434`
- **Disable** the SSL connection if using tools such as **pgAdmin**

#### Database access via psql

Enter the container
```bash
docker exec -it cpus-sql-dev-db bash
```

Access psql
```bash
psql -U admin -W -d data
```

- Password: `admin`


## CRUD operations

- **GET** (all available processors without any pagination)
  ```bash
  curl -X GET http://localhost:3001/api/cpus
  ```

- **GET** (paginated data)
  ```bash
  curl -X GET "http://localhost:3001/api/cpus?limit=2&offset=2"
  ```

  - Quotes are mandatory for using query params with the `curl` command

  - On the example, the **Items per page** is set to **2** and the **page number** is set to **2**

- **GET** (using search terms)
  ```bash
  curl -X GET "http://localhost:3001/api/cpus?search=amd"
  ```

  - This query can also be combined with the previous **pagination params**

- **GET by ID**
  ```bash
  curl -X GET http://localhost:3001/api/cpus/<id>
  ```

- **POST** (All fields are required, only the **TDP** is optional)
  ```bash
  curl -X POST http://localhost:3001/api/cpus -H "Content-Type: application/json" -d '{ "manufacturer":"AMD", "model":"Ryzen 7 7800X3D", "cores":8, "threads":16, "cache":104, "baseclock":4.2, "boostclock":5.2, "architecture":"Zen 4", "mbsocket":"AM5", "tdp":120 }'
  ```

- **PUT** (All columns are necessary, including the ones that are not going to be updated)
  ```bash
  curl -X PUT http://localhost:3001/api/cpus/20 -H "Content-Type: application/json" -d '{ "manufacturer":"AMD", "model":"Ryzen 5 7600X", "cores":6, "threads":12, "cache":38, "baseclock":4.7, "boostclock":5.3, "architecture":"Zen 4", "mbsocket":"AM5", "tdp":105 }'
  ```

- **DELETE**
  ```bash
  curl -X DELETE http://localhost:3001/api/cpus/<id>'
  ```


## Tests

### Integration tests

Features:

- Implemented using the Node test runner with Supertest.

**Note: the Node test runner uses the compiled code in `/build`.**

Enter the server folder
```bash
cd ./server
```

Run the tests
```bash
npm run test
```

- This command will automatically **compile** the code before running the test suites.

### E2E (Cypress)

Install dependencies

- Cypress
  ```bash
  cd ./e2e && npm install
  ```

- Frontend
  ```bash
  cd ./client && npm install
  ```

- Backend Server
  ```bash
  cd ./server && npm install
  ```

Run the tests

- On CLI
  ```bash
  npm run e2e
  ```

- On UI mode (Web Browser)
  ```bash
  npm run e2e:ui
  ```
