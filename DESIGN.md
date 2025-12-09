# Design Document – Patient Document Portal

## 1. Tech Stack Choices

### Q1. What frontend framework did you use and why?

I used **React with Vite** as the frontend framework.

React is easy to use, popular in the industry, and helps in building UI using components.  
Vite makes the project start fast and improves development speed.

---

### Q2. What backend framework did you choose and why?

I used **Node.js with Express.js**.

Express is lightweight and simple. It allows easy creation of APIs and supports middleware like Multer which is required to upload files.

---

### Q3. What database did you choose and why?

I used **MongoDB**.

MongoDB is flexible and easy to use.  
Since file metadata does not require fixed columns, MongoDB is suitable for storing data like filename, file size, and file path.

---

### Q4. If you were to support 1,000 users, what changes would you consider?

If the system had many users, I would:

- Add authentication (login system)
- Store files in cloud storage (AWS S3, Firebase)
- Add file size limits
- Improve security and validation
- Add pagination for large file lists
- Use caching
- Add role-based access

---

## 2. Architecture Overview

### System Flow

1. User uploads file using React frontend.
2. React sends file to backend API.
3. Backend stores file in local `uploads/` folder.
4. Backend saves file metadata in MongoDB.
5. Frontend fetches file list from backend.
6. User can download or delete files via API.

---

### Architecture Diagram (Text Representation)

````

React Frontend
|
|
Express Backend API
|
|
MongoDB Database
|
uploads/ folder

```

---

## 3. API Specification

---

### Upload File

```

POST /documents/upload

````

**Request:**  
FormData with key "file"

**Response:**
```json
{
  "message": "File uploaded successfully"
}
````

---

### List Files

```
GET /documents
```

**Response:**

```json
[
  {
    "_id": "123",
    "filename": "test.pdf",
    "filepath": "uploads/test.pdf",
    "filesize": 2048,
    "createdAt": "2025-01-01"
  }
]
```

---

### Download File

```
GET /documents/:id
```

Returns actual PDF file for download.

---

### Delete File

```
DELETE /documents/:id
```

**Response:**

```json
{
  "message": "Deleted successfully"
}
```

---

## 4. Data Flow Description

### Upload Process

1. User selects a PDF file.
2. Frontend sends POST request.
3. Multer saves file to `uploads/`.
4. Metadata is stored in MongoDB.
5. Frontend shows success message.
6. List refreshes automatically.

---

### Download Process

1. User clicks download.
2. Frontend sends GET request.
3. Backend returns the file.
4. Browser downloads PDF.

---

## 5. Assumptions

* No login system is needed.
* Only PDF files are allowed.
* Files are smaller than 5 MB.
* One user only.
* Local system deployment.
* No cloud storage required.
* MongoDB is available locally.

---

## Conclusion

This project demonstrates:

* Full-stack knowledge
* API design
* Database usage
* File handling
* Error handling
* Frontend interaction

