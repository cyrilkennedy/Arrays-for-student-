const express = require('express');
const app = express();
const dotenv = require ("dotenv")
// app.listen(5000, () => {
//   console.log('Server is running on port 5000');
// });



dotenv.config()

const port = process.env.PORT || 6000;

app.listen(port, () => {
  console.log(`Server is running on port 666 ${port}`);
});

// Students with experiment assignment
const students = [
  {
    firstname: "John",
    lastname: "Doe",
    email: "john.doe@example.com",
    phone: "08011112222",
    experiment: {
      purpose: "Test effectiveness of common pain relievers on mild headaches.",
      assignedDrug: {
        name: "Paracetamol",
        description: "Relieves mild to moderate pain and reduces fever.",
        manufacturer: "Emzor Pharmaceuticals",
        type: "Tablet",
        expiryDate: "2026-05-12"
      }
    }
  },
  {
    firstname: "Mary",
    lastname: "Okafor",
    email: "mary.okafor@example.com",
    phone: "08022223333",
    experiment: {
      purpose: "Study antibiotic response in respiratory tract infections.",
      assignedDrug: {
        name: "Amoxicillin",
        description: "An antibiotic used to treat a wide range of bacterial infections.",
        manufacturer: "GlaxoSmithKline",
        type: "Capsule",
        expiryDate: "2025-11-20"
      }
    }
  },
  {
    firstname: "Ahmed",
    lastname: "Bello",
    email: "ahmed.bello@example.com",
    phone: "08033334444",
    experiment: {
      purpose: "Observe reduction of inflammation in sports-related injuries.",
      assignedDrug: {
        name: "Ibuprofen",
        description: "Used for relief of pain, inflammation, and fever.",
        manufacturer: "Pfizer",
        type: "Tablet",
        expiryDate: "2026-01-15"
      }
    }
  },
  {
    firstname: "Chioma",
    lastname: "Eze",
    email: "chioma.eze@example.com",
    phone: "08044445555",
    experiment: {
      purpose: "Evaluate cough suppression in patients with seasonal flu.",
      assignedDrug: {
        name: "Cough Syrup",
        description: "Soothes throat irritation and reduces coughing.",
        manufacturer: "Johnson & Johnson",
        type: "Syrup",
        expiryDate: "2025-09-30"
      }
    }
  },
  {
    firstname: "David",
    lastname: "Adams",
    email: "david.adams@example.com",
    phone: "08055556666",
    experiment: {
      purpose: "Monitor glucose-lowering effects in type 2 diabetes patients.",
      assignedDrug: {
        name: "Metformin",
        description: "Controls high blood sugar in type 2 diabetes.",
        manufacturer: "Sun Pharma",
        type: "Tablet",
        expiryDate: "2027-03-18"
      }
    }
  }
];

// Endpoint to get all students
app.get("/students", (req, res) => {
  res.json(students);
});

// Endpoint to get student by index
app.get("/students/:id", (req, res) => {
  const id = req.params.id;
  res.json(students[id]);
}); 