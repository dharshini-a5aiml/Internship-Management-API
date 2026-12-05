
import express from "express";

const app = express();
app.use(express.json());

let internships = [
  {
    id: 1,
    title: "Frontend Developer Intern",
    company: "ABC Technologies",
    domain: "Web Development",
    location: "Remote"
  },
  {
    id: 2,
    title: "Python Developer Intern",
    company: "Tech Solutions",
    domain: "Python",
    location: "Chennai"
  },
  {
    id: 3,
    title: "Machine Learning Intern",
    company: "AI Innovations",
    domain: "Artificial Intelligence",
    location: "Remote"
  },
  {
    id: 4,
    title: "Data Analyst Intern",
    company: "DataWorks",
    domain: "Data Science",
    location: "Bangalore"
  }
];

let nextId = 5;

function validateInternship(data) {
  const fields = ["title", "company", "domain", "location"];

  return fields.every(
    field =>
      typeof data[field] === "string" &&
      data[field].trim().length > 0
  );
}

// Home route
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to Internship Management API",
    endpoints: [
      "GET /api/internships",
      "GET /api/internships/:id",
      "POST /api/internships",
      "PUT /api/internships/:id",
      "DELETE /api/internships/:id"
    ]
  });
});

// Get all internships with pagination
app.get("/api/internships", (req, res) => {
  const page = Math.max(1, parseInt(req.query.page) || 1);
  const limit = Math.min(
    50,
    Math.max(1, parseInt(req.query.limit) || 10)
  );

  const start = (page - 1) * limit;
  const results = internships.slice(start, start + limit);

  res.status(200).json({
    success: true,
    page,
    limit,
    total: internships.length,
    data: results
  });
});

// Get internship by ID
app.get("/api/internships/:id", (req, res) => {
  const id = Number(req.params.id);
  const internship = internships.find(item => item.id === id);

  if (!internship) {
    return res.status(404).json({
      success: false,
      message: "Internship not found"
    });
  }

  res.status(200).json({
    success: true,
    data: internship
  });
});

// Create internship
app.post("/api/internships", (req, res) => {
  if (!validateInternship(req.body)) {
    return res.status(400).json({
      success: false,
      message: "All fields are required: title, company, domain, location"
    });
  }

  const newInternship = {
    id: nextId++,
    title: req.body.title.trim(),
    company: req.body.company.trim(),
    domain: req.body.domain.trim(),
    location: req.body.location.trim()
  };

  internships.push(newInternship);

  res.status(201).json({
    success: true,
    message: "Internship created successfully",
    data: newInternship
  });
});

// Update internship
app.put("/api/internships/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = internships.findIndex(item => item.id === id);

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: "Internship not found"
    });
  }

  if (!validateInternship(req.body)) {
    return res.status(400).json({
      success: false,
      message: "All fields are required"
    });
  }

  internships[index] = {
    id,
    title: req.body.title.trim(),
    company: req.body.company.trim(),
    domain: req.body.domain.trim(),
    location: req.body.location.trim()
  };

  res.status(200).json({
    success: true,
    message: "Internship updated successfully",
    data: internships[index]
  });
});

// Delete internship
app.delete("/api/internships/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = internships.findIndex(item => item.id === id);

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: "Internship not found"
    });
  }

  internships.splice(index, 1);

  res.status(200).json({
    success: true,
    message: "Internship deleted successfully"
  });
});

// Handle unknown routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
