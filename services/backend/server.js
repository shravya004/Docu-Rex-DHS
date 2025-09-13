require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const multer = require('multer');
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();
const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

// storage for uploaded files
const upload = multer({ dest: 'uploads/' });

// 👇 Seed user on startup
(async () => {
  const count = await prisma.user.count();
  if (count === 0) {
    const demoUser = await prisma.user.create({
      data: {
        name: 'Demo User',
        email: 'demo@example.com',
        password: 'password123',
      },
    });
    console.log(`✅ Seeded demo user with id=${demoUser.id}`);
  }
})();

// register user
app.post('/users', async (req, res) => {
  const { name, email, password } = req.body;
  const user = await prisma.user.create({ data: { name, email, password } });
  res.json(user);
});

// upload document
app.post('/documents', upload.single('file'), async (req, res) => {
  try {
    const { title, userId } = req.body;

    // If no userId provided, default to first user
    let uid = userId;
    if (!uid) {
      const firstUser = await prisma.user.findFirst();
      uid = firstUser.id;
    }

    const doc = await prisma.document.create({
      data: {
        title,
        filePath: req.file.path,
        userId: parseInt(uid),
      },
    });

    res.json(doc);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// list documents
app.get('/documents', async (req, res) => {
  const docs = await prisma.document.findMany({ include: { user: true } });
  res.json(docs);
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
