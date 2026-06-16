const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send(`
  <html>
  <head>
    <title>CodeAlpha Social Media Platform</title>
    <style>
      body{
        font-family: Arial, sans-serif;
        background:#f4f4f4;
        padding:20px;
      }
      .card{
        background:white;
        padding:15px;
        margin:15px 0;
        border-radius:10px;
        box-shadow:0 0 5px gray;
      }
      button{
        padding:8px 15px;
        background:#1877f2;
        color:white;
        border:none;
        border-radius:5px;
      }
    </style>
  </head>

  <body>

    <h1>📱 CodeAlpha Social Media Platform</h1>

    <div class="card">
      <h2>👤 User Profile</h2>
      <p><b>Name:</b> Durga</p>
      <p><b>Username:</b> @durga</p>
      <p><b>Followers:</b> 120</p>
      <p><b>Following:</b> 85</p>
    </div>

    <div class="card">
      <h2>📝 Post 1</h2>
      <p>Hello everyone! Welcome to my Social Media Platform.</p>
      <button>👍 Like (25)</button>

      <h3>Comments</h3>
      <ul>
        <li>Nice Post!</li>
        <li>Great Work!</li>
      </ul>
    </div>

    <div class="card">
      <h2>📝 Post 2</h2>
      <p>I am learning Full Stack Development with CodeAlpha Internship.</p>
      <button>👍 Like (40)</button>

      <h3>Comments</h3>
      <ul>
        <li>Awesome Project!</li>
        <li>Keep Going!</li>
      </ul>
    </div>

    <div class="card">
      <h2>👥 Followers List</h2>
      <ul>
        <li>Rahul</li>
        <li>Priya</li>
        <li>Kiran</li>
        <li>Arjun</li>
      </ul>
    </div>

  </body>
  </html>
  `);
});

app.listen(5000, () => {
  console.log("Social Media App Running On Port 5000");
});