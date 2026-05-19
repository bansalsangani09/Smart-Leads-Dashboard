# Smart Leads Dashboard API Documentation

The Smart Leads Dashboard backend is built using Express.js, TypeScript, and MongoDB.

## Base URL
`https://smart-leads-dashboard-4xyj.onrender.com/api`

---

## Authentication Endpoints

### 1. Register a New User
* **URL**: `/auth/register`
* **Method**: `POST`
* **Access**: Public
* **Request Body**:
  ```json
  {
    "name": "John Doe",
    "email": "john@test.com",
    "password": "Password123",
    "role": "Sales User" // optional: "Admin" or "Sales User"
  }
  ```
* **Success Response (201 Created)**:
  ```json
  {
    "_id": "60d21b4667d0d8992e610c85",
    "name": "John Doe",
    "email": "john@test.com",
    "role": "Sales User",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
  ```

### 2. Login User
* **URL**: `/auth/login`
* **Method**: `POST`
* **Access**: Public
* **Request Body**:
  ```json
  {
    "email": "john@test.com",
    "password": "Password123"
  }
  ```
* **Success Response (200 OK)**:
  ```json
  {
    "_id": "60d21b4667d0d8992e610c85",
    "name": "John Doe",
    "email": "john@test.com",
    "role": "Sales User",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
  ```

### 3. Get Current User Profile
* **URL**: `/auth/me`
* **Method**: `GET`
* **Access**: Private (Bearer Token)
* **Headers**: `Authorization: Bearer <token>`
* **Success Response (200 OK)**:
  ```json
  {
    "_id": "60d21b4667d0d8992e610c85",
    "name": "John Doe",
    "email": "john@test.com",
    "role": "Sales User"
  }
  ```

---

## Leads Endpoints

### 1. Get Leads (with Pagination, Filters, and Sorting)
* **URL**: `/leads`
* **Method**: `GET`
* **Access**: Private (Bearer Token)
* **Query Parameters**:
  * `page` (optional, default: `1`)
  * `limit` (optional, default: `10`)
  * `search` (optional, search by name/email)
  * `status` (optional: `New`, `Contacted`, `Qualified`, `Lost`)
  * `source` (optional: `Website`, `Instagram`, `Referral`)
  * `sort` (optional: `Latest`, `Oldest`)
* **Success Response (200 OK)**:
  ```json
  {
    "leads": [
      {
        "_id": "60d21b4667d0d8992e610c89",
        "name": "Jane Lead",
        "email": "jane@gmail.com",
        "status": "New",
        "source": "Website",
        "createdBy": {
          "_id": "60d21b4667d0d8992e610c85",
          "name": "John Doe",
          "email": "john@test.com"
        },
        "createdAt": "2026-05-18T15:00:00.000Z",
        "updatedAt": "2026-05-18T15:00:00.000Z"
      }
    ],
    "pagination": {
      "total": 1,
      "page": 1,
      "pages": 1
    }
  }
  ```

### 2. Create a Lead
* **URL**: `/leads`
* **Method**: `POST`
* **Access**: Private (Bearer Token)
* **Request Body**:
  ```json
  {
    "name": "Jane Lead",
    "email": "jane@gmail.com",
    "status": "New",
    "source": "Website"
  }
  ```
* **Success Response (201 Created)**:
  ```json
  {
    "_id": "60d21b4667d0d8992e610c89",
    "name": "Jane Lead",
    "email": "jane@gmail.com",
    "status": "New",
    "source": "Website",
    "createdBy": "60d21b4667d0d8992e610c85",
    "createdAt": "2026-05-18T15:00:00.000Z",
    "updatedAt": "2026-05-18T15:00:00.000Z"
  }
  ```

### 3. Update a Lead
* **URL**: `/leads/:id`
* **Method**: `PUT`
* **Access**: Private (Bearer Token)
* **Request Body**:
  ```json
  {
    "status": "Contacted"
  }
  ```
* **Success Response (200 OK)**:
  ```json
  {
    "_id": "60d21b4667d0d8992e610c89",
    "name": "Jane Lead",
    "email": "jane@gmail.com",
    "status": "Contacted",
    "source": "Website",
    "createdBy": "60d21b4667d0d8992e610c85",
    "createdAt": "2026-05-18T15:00:00.000Z",
    "updatedAt": "2026-05-18T15:05:00.000Z"
  }
  ```

### 4. Delete a Lead
* **URL**: `/leads/:id`
* **Method**: `DELETE`
* **Access**: Private (Bearer Token + Admin Role Only)
* **Success Response (200 OK)**:
  ```json
  {
    "message": "Lead removed"
  }
  ```

### 5. Export Leads to CSV
* **URL**: `/leads/export`
* **Method**: `GET`
* **Access**: Private (Bearer Token)
* **Query Parameters**: (Same as Get Leads filters)
* **Success Response (200 OK)**:
  * Returns a downlodable CSV file stream.
