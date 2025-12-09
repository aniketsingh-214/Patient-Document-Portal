# Patient Document Portal

A simple full-stack web application where users can upload, view, download, and delete medical PDF documents.

This project is built as part of a Full Stack Developer assessment to demonstrate frontend, backend, and database integration.

---

## Technologies Used

### Frontend
- React (with Vite)
- Axios for API calls

### Backend
- Node.js
- Express.js
- Multer for file upload

### Database
- MongoDB (for storing file metadata)

### File Storage
- Local `uploads/` directory

---

## Features

- Upload PDF files
- View list of uploaded documents
- Download any file
- Delete a file
- Shows success / failure messages
- Prevents non-PDF uploads

---

## Project Structure

```

patient-portal/
│
├── frontend/
├── backend/
├── design.md
├── README.md

````

---

## Backend Setup

Go to backend folder:

```bash
cd backend
````

Install packages:

```bash
npm install
```

Create `.env` file in backend:

```env
MONGO_URI=mongodb://localhost:27017/patient_portal
```

Start backend server:

```bash
npm run dev
```

Server runs at:

```
http://localhost:5000
```

---

## Frontend Setup

Go to frontend folder:

```bash
cd frontend
```

Install packages:

```bash
npm install
```

Run React app:

```bash
npm run dev
```

Frontend runs at:

```
http://localhost:5173
```

---

## API Endpoints

### Upload Document

```
POST /documents/upload
```

### Get All Documents

```
GET /documents
```

### Download File

```
GET /documents/:id
```

### Delete File

```
DELETE /documents/:id
```

---

## Example API Test (Using Postman or Browser)

View all documents:

```
http://localhost:5000/documents
```

---

## Notes

* Only PDF files are accepted
* Files are stored locally
* Metadata is saved in MongoDB
* Single-user system
* No login required

---

## Conclusion

This project shows basic understanding of:

* React frontend
* REST APIs using Express
* MongoDB integration
* File handling using Multer
* Full-stack flow

