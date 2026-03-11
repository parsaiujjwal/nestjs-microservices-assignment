# Frontend – Dynamic Form (Next.js)

## Overview

This frontend application is built using **Next.js and React**.
It dynamically renders form fields based on configuration data and saves the submitted form data in **localStorage**.

---

## Tech Stack

* Next.js
* React
* TypeScript
* Material UI
* React Hook Form

---

## Features

* Dynamic form generation
* Multiple field types supported
* Field validations
* Data saved to **localStorage**
* Clean UI using **Material UI**

---

## Supported Field Types

| Field Type | Description          |
| ---------- | -------------------- |
| TEXT       | Text input field     |
| LIST       | Dropdown select      |
| RADIO      | Radio button options |

---

## Validation Rules

* Required fields
* Minimum length
* Maximum length
* Custom validation messages

---

## Project Structure

```
frontend
│
├── app
│   ├── page.tsx
│   └── layout.tsx
│
├── components
│   └── DynamicForm.tsx
│
├── data
│   └── formFields.ts
│
└── package.json
```

---

## Installation

Navigate to frontend directory:

```
cd frontend
```

Install dependencies:

```
npm install
```

---

## Run Development Server

```
npm run dev
```

Open browser:

```
http://localhost:3000
```

---

## How It Works

1. Form fields are defined in a configuration file.
2. The **DynamicForm component** loops through the fields.
3. Each field type is rendered dynamically.
4. React Hook Form handles validation and submission.
5. Submitted data is stored in **localStorage**.

---

## Example Form Submission

After submitting the form:

```
localStorage → formData
```

Example stored data:

```
{
 "name": "John",
 "email": "john@example.com",
 "gender": "Male"
}
```

---

## Notes

* Form UI built with **Material UI components**.
* React Hook Form ensures optimized form performance.
* Data persistence handled via **localStorage**.

---

## Future Improvements

* Backend API integration
* Database storage
* Authentication
* Form analytics
