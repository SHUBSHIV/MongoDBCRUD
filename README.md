Express server setup for handling HTTP requests.
CRUD operations for a MongoDB user collection using Mongoose:
/create: Adds a new user.
/update: Updates the user's name based on userName.
/read: Reads and returns all users.
/delete: Deletes a user by name.
MongoDB connection and user schema are handled in usermodel.js.
This code demonstrates basic RESTful API endpoints for user management with Node.js, Express, and MongoDB.

express – for creating the server and routes
install i express
mongoose – for connecting to MongoDB and defining models
install i mongoose
Install them using the following command in your terminal:

If you want automatic server restarts during development, you can also install nodemon (optional):

A Beginner’s Guide to RESTful APIs

APIs (Application Programming Interfaces) have become the backbone of modern software development. Whether you’re building a mobile app, a web service, or integrating third-party tools, chances are you’ll be working with APIs. Among the different types of APIs, RESTful APIs are the most popular because of their simplicity, scalability, and ease of integration.

In this article, we’ll break down what RESTful APIs are, why they matter, and how they work with real-world examples.

🌐 What is an API?

At its core, an API is a bridge that allows two software systems to talk to each other. For example:

When you use Uber, the app calls APIs to get real-time maps from Google.

When you log in with Facebook/Google, an API is used to verify your credentials.

Think of APIs as menus in a restaurant. You (the client) place an order, the waiter (API) takes it to the kitchen (server), and then brings back your food (data).

🚀 What Does REST Mean?

REST stands for Representational State Transfer. It’s not a technology but a set of design principles for building APIs.

A RESTful API follows these key rules:

Stateless – Every request from client to server must contain all the necessary information. The server doesn’t remember previous requests.

Client-Server Separation – The client (frontend) and server (backend) work independently.

Uniform Interface – REST uses standard HTTP methods:

GET → Retrieve data

POST → Create new data

PUT → Update existing data

DELETE → Remove data

Resource-Based – Everything is treated as a resource, identified by a unique URL.
Example:

GET /users → Fetch all users

GET /users/101 → Fetch user with ID 101

🛠 Example of a RESTful API

Let’s imagine you are building a Bookstore API.

Endpoints could look like this:

GET /books → Get a list of books

GET /books/5 → Get details of book with ID 5

POST /books → Add a new book

PUT /books/5 → Update details of book with ID 5

DELETE /books/5 → Remove book with ID 5

A sample GET response for /books/5 might be:

{
  "id": 5,
  "title": "Clean Code",
  "author": "Robert C. Martin",
  "price": 450
}

⚡ Why Use RESTful APIs?

Simplicity → Uses standard HTTP methods.

Scalability → Works well across distributed systems.

Flexibility → Supports multiple data formats (JSON, XML, etc.), though JSON is most common.

Interoperability → Any client (web, mobile, IoT) can consume the API.

🔒 Best Practices for RESTful APIs

Use nouns, not verbs in endpoints → /users/123 not /getUser.

Use proper HTTP status codes → 200 OK, 404 Not Found, 500 Internal Server Error.

Paginate results for large data sets → /books?page=2&limit=10.

Secure with authentication → Use tokens (JWT, OAuth).

Version your APIs → /api/v1/users to avoid breaking old clients.

✅ Conclusion

RESTful APIs are the glue of the internet, powering everything from social media apps to online payments. By following REST principles, developers can build APIs that are easy to use, maintain, and scale.

If you’re just starting your API journey, try building a simple CRUD (Create, Read, Update, Delete) app and expose its data via RESTful endpoints. With time, you’ll appreciate why REST has become the industry standard.

