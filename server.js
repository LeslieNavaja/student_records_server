const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
    res.send(`
        <!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Student Form</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      background-color: #f4f4f4;
    }

    .main-container {
      margin-top: 50px;
      margin-left: auto;
      margin-right: auto;
      max-width: 600px;
      border: 1px solid #7395c4;
      border-radius: 10px;
      background-color: white;
      padding: 20px;
    }

    label {
      font-size: 16px;
      font-weight: bold;
      margin-top: 15px;
      display: block;
    }

    input {
      width: 100%;
      padding: 15px;
      border-radius: 10px;
      border: 1px solid #7395c4;
      margin-top: 5px;
      font-size: 14px;
    }

    .button-container {
      display: flex;
      justify-content: space-between;
      margin-top: 30px;
    }

    .custom-button {
      padding: 10px 20px;
      border-radius: 8px;
      flex: 1;
      margin: 0 5px;
      font-weight: bold;
      border: none;
      cursor: pointer;
    }

    .clear-btn {
      background-color: #BAE0F3;
      color: #16438A;
    }

    .submit-btn {
      background-color: #16438A;
      color: white;
    }
  </style>
</head>
<body>

  <div class="main-container">
    <label for="studentId">Student ID</label>
    <input type="text" id="studentId" placeholder="Enter Student ID">

    <label for="lastName">Last Name</label>
    <input type="text" id="lastName" placeholder="Enter Last Name">

    <label for="firstName">First Name</label>
    <input type="text" id="firstName" placeholder="Enter First Name">

    <label for="yrSection">Year/Section</label>
    <input type="text" id="yrSection" placeholder="Enter Year/Section">

    <div class="button-container">
      <button class="custom-button clear-btn" onclick="handleClear()">Clear</button>
      <button class="custom-button submit-btn" onclick="handleSubmit()">Submit</button>
    </div>
  </div>


</body>
</html>

        
        `);
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});