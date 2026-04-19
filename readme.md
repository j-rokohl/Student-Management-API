
# Student Management API with Express and MongoDB

A backend application that allows you to manage student records. This will help you practice working with Express.js, MongoDB, Mongoose, and environment configuration using .env files.

## Start the Server

Start the server with:

`npm start`

## View in the Browser

The server will run on http://localhost:3500 if connected to MongoDB. If running locally, it will run on http://localhost:3000.

## Add your .env file in the root

If you will run this on your end, create a .env file in the root to connect to your MongoDB cluster. 

**The .env file looks something like this:**

`PORT=3500` 

`DATABASE_URI=mongodb+srv://<USERNAME>:<PASSWORD>@<CLUSTER_ADDRESS>/<DATABASE_NAME>?retryWrites=true&w=majority&appName=<APP_NAME>`

**The free cluster in MongoDB looks something like this:**
![Get screenshot](https://julissa-student-api.netlify.app/MONGO-DB.png)

## Test Screenshots

**Here are some screenshots of the tests that I ran:**

### GET /students
![Get screenshot](https://julissa-student-api.netlify.app/GET.png)

### GET /students/:id
![Get one student screenshot](https://julissa-student-api.netlify.app/GET-ID.png)

### POST /students
![Post screenshot](https://julissa-student-api.netlify.app/POST.png)

### PUT /students
![Put screenshot](https://julissa-student-api.netlify.app/PUT.png)

### DELETE /students
![Delete screenshot](https://julissa-student-api.netlify.app/DELETE.png)