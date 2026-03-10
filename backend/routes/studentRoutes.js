import express from 'express';
import jwt from 'jsonwebtoken';
import Student from '../models/Student.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// Register a new student
router.post('/register', async (req, res) => {
  try {
    const { studentId, name, email, password, department, course } = req.body;

    // Check if student already exists
    const existingStudent = await Student.findOne({ 
      $or: [{ email }, { studentId }] 
    });

    if (existingStudent) {
      return res.status(400).json({ 
        message: 'Student with this email or ID already exists' 
      });
    }

    const student = new Student({
      studentId,
      name,
      email,
      password,
      department,
      course
    });

    await student.save();

    // Generate JWT token
    const token = jwt.sign(
      { id: student._id },
      process.env.JWT_SECRET || 'your_jwt_secret_key_here_change_in_production',
      { expiresIn: '7d' }
    );

    res.status(201).json({
      token,
      student: {
        id: student._id,
        studentId: student.studentId,
        name: student.name,
        email: student.email,
        department: student.department,
        course: student.course
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Login student
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Please provide email and password' });
    }

    const student = await Student.findOne({ email });

    if (!student) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const isMatch = await student.comparePassword(password);

    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Generate JWT token
    const token = jwt.sign(
      { id: student._id },
      process.env.JWT_SECRET || 'your_jwt_secret_key_here_change_in_production',
      { expiresIn: '7d' }
    );

    res.json({
      token,
      student: {
        id: student._id,
        studentId: student.studentId,
        name: student.name,
        email: student.email,
        department: student.department,
        course: student.course
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get current student profile
router.get('/me', authenticate, async (req, res) => {
  try {
    res.json({
      student: {
        id: req.student._id,
        studentId: req.student.studentId,
        name: req.student.name,
        email: req.student.email,
        department: req.student.department,
        course: req.student.course
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all students (for admin purposes)
router.get('/all', authenticate, async (req, res) => {
  try {
    const students = await Student.find({ isActive: true })
      .select('-password')
      .sort({ name: 1 });
    res.json({ students });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
