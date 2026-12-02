# Product CRUD API – Development and Learning Log

## 1. Project Overview

I built a REST API using Node.js and Express.js to perform CRUD (Create, Read, Update, Delete) operations on product records.

During development, I implemented individual product operations, added bulk product creation, tested the endpoints using Postman, and exposed the local server using ngrok.

This README documents the development process, implementation details, commands, doubts, and learnings.

## 2. Technologies and Tools Used

- Node.js – JavaScript runtime
- Express.js – Backend framework
- Postman – API testing
- ngrok – Public access to the local server
- VS Code – Code editor
- Git – Version control
- GitHub – Code hosting and project tracking

## 3. Development Work Completed

### Step 1: Created the Express server

- Created the Node.js project.
- Set up Express.js.
- Configured `express.json()` to accept JSON request bodies.
- Started the server on port `3000`.

Command:

```bash
node server.js
```

### Step 2: Created initial product records

Created an in-memory JavaScript array containing three products:

- Laptop – ₹50,000
- Mouse – ₹500
- Keyboard – ₹1,000

Each product has an ID, name, and price.

### Step 3: Implemented CRUD operations

Implemented the following API endpoints:

| Operation | Method | Endpoint |
|---|---|---|
| Get all products | GET | `/api/products` |
| Get product by ID | GET | `/api/products/:id` |
| Add product | POST | `/api/products` |
| Update product | PUT | `/api/products/:id` |
| Delete product | DELETE | `/api/products/:id` |

Also implemented:
- Automatic ID generation for new products.
- Product lookup using IDs.
- 404 responses when a product is not found.
- JSON responses for API operations.

### Step 4: Implemented bulk product creation

Added a new endpoint:

`POST /api/products/bulk`

This endpoint accepts an array of products in the JSON request body and adds multiple products in one request.

Tested it successfully by adding:

- Monitor – ₹12,000
- Headphones – ₹2,000
- Webcam – ₹3,500

### Step 5: Tested the API using Postman

Tested the following:
- GET – Retrieve all products.
- GET by ID – Retrieve an individual product.
- POST – Add a new product.
- POST bulk – Add multiple products.
- PUT – Update an existing product.
- DELETE – Delete a product.

Verified the responses returned by the API.

### Step 6: Configured ngrok for external access

Downloaded and extracted ngrok in the project directory.

Configured the ngrok authentication token and started the tunnel using:

```bash
./ngrok http 3000
```

Used the generated public URL in Postman to access the API externally.

## 4. Important Commands Used

| Command | Purpose |
|---|---|
| `node server.js` | Starts the Express server |
| `npm install` | Installs project dependencies |
| `./ngrok http 3000` | Starts the ngrok tunnel |
| `git status` | Checks changed files |
| `git add .` | Stages changes |
| `git commit -m "message"` | Saves changes in Git history |
| `git push` | Uploads committed changes to GitHub |
| `git pull` | Retrieves and integrates remote changes |

## 5. Questions, Doubts and What I Learned

### 1. Why did `./ngrok` work, but `ngrok http 3000` show "Command not found"?

ngrok was downloaded and extracted into my project directory.

- `./ngrok` executes the file from the current directory.
- `ngrok` asks Linux to find the executable in directories listed in the system PATH.
- Since ngrok was not added to PATH, Linux could not find it using just `ngrok`.

**Learning:** Difference between executing a local file and running a system-accessible command.

### 2. Why did the ngrok URL show "Cannot GET /"?

I initially opened the base ngrok URL, but my Express application did not have a GET route defined for `/`.

My actual API endpoints were under `/api/products`.

**Learning:** A server can be running correctly even when its root URL does not display a webpage. The correct API endpoint must be accessed.

### 3. How can I access my locally running API externally?

My Express server runs locally on port `3000`.

ngrok creates a public forwarding URL that connects to the local server.

**Learning:** How tunnelling works and how a locally hosted API can be accessed externally.

### 4. How can I add multiple records in one request?

Initially, I was adding products one at a time using POST.

I added a bulk endpoint that accepts an array of product objects.

**Learning:** How to handle arrays in Express request bodies and add multiple records in a single request.

### 5. What is the difference between Git Pull, Push and Pull Request?

- **Git Pull:** Fetches and integrates remote changes into the local branch.
- **Git Push:** Uploads local commits to the remote repository.
- **Pull Request:** Requests that changes from one branch be reviewed and merged into another.

**Learning:** How Git tracks changes and how GitHub supports collaboration.

### 6. Why do added products disappear after restarting the server?

The current project stores products in a JavaScript array.

This array exists only while the Node.js process is running.

**Learning:** Difference between temporary in-memory storage and persistent database storage.

## 6. How to Update This Project on GitHub

Whenever I make changes to the code or README, I can update GitHub using the following workflow.

### Step 1: Check changed files

```bash
git status
```

### Step 2: Stage the changes

```bash
git add .
```

### Step 3: Commit the changes

```bash
git commit -m "Updated CRUD API and documentation"
```

### Step 4: Push changes to GitHub

```bash
git push
```

Note: If GitHub has remote changes that are not present locally, I may need to pull and integrate those changes before pushing.

## 7. Important Notes

- Product records are currently stored in an in-memory JavaScript array.
- Data resets when the server restarts.
- Database integration has not yet been implemented.
- The ngrok public URL is temporary and may change when a new tunnel is started.
- The ngrok authentication token should never be committed to GitHub.

## 8. Learning Notes and References

Additional technical notes and learning material:

[Notion – LLM Basics, Context Windows, Token Consumption](https://app.notion.com/p/LLM-Basics-Context-Windows-Token-Consumption-425de6d9218a81b698a0d9fc742a162b?source=copy_link)

## 9. Future Improvements

- Integrate a database for persistent storage.
- Add input validation.
- Improve error handling.
- Implement authentication and authorization.
- Add API documentation.
- Deploy the API to a permanent hosting platform.

---

**Current Project Status:** CRUD operations and bulk product creation implemented and tested using Postman. External API access configured using ngrok. Development and learning notes documented.