import express from 'express';
import Attendance from '../models/Attendance.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// Mark login (start attendance)
router.post('/login', authenticate, async (req, res) => {
  try {
    const student = req.student;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Check if attendance already exists for today
    const existingAttendance = await Attendance.findOne({
      student: student._id,
      date: {
        $gte: today,
        $lt: new Date(today.getTime() + 24 * 60 * 60 * 1000)
      }
    });

    if (existingAttendance) {
      if (existingAttendance.logoutTime) {
        return res.status(400).json({ 
          message: 'You have already logged out today. Cannot login again.' 
        });
      }
      return res.status(400).json({ 
        message: 'You have already logged in today' 
      });
    }

    const attendance = new Attendance({
      student: student._id,
      studentId: student.studentId,
      date: new Date(),
      loginTime: new Date(),
      status: 'present'
    });

    await attendance.save();

    res.status(201).json({
      message: 'Login time recorded successfully',
      attendance: {
        id: attendance._id,
        loginTime: attendance.loginTime,
        date: attendance.date
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Mark logout (end attendance)
router.post('/logout', authenticate, async (req, res) => {
  try {
    const student = req.student;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Find today's attendance record
    const attendance = await Attendance.findOne({
      student: student._id,
      date: {
        $gte: today,
        $lt: new Date(today.getTime() + 24 * 60 * 60 * 1000)
      }
    });

    if (!attendance) {
      return res.status(404).json({ 
        message: 'No login record found for today. Please login first.' 
      });
    }

    if (attendance.logoutTime) {
      return res.status(400).json({ 
        message: 'You have already logged out today' 
      });
    }

    attendance.logoutTime = new Date();
    await attendance.save();

    res.json({
      message: 'Logout time recorded successfully',
      attendance: {
        id: attendance._id,
        loginTime: attendance.loginTime,
        logoutTime: attendance.logoutTime,
        duration: attendance.duration,
        status: attendance.status
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get current attendance status
router.get('/status', authenticate, async (req, res) => {
  try {
    const student = req.student;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const attendance = await Attendance.findOne({
      student: student._id,
      date: {
        $gte: today,
        $lt: new Date(today.getTime() + 24 * 60 * 60 * 1000)
      }
    });

    if (!attendance) {
      return res.json({
        isLoggedIn: false,
        message: 'No attendance record for today'
      });
    }

    res.json({
      isLoggedIn: !attendance.logoutTime,
      attendance: {
        id: attendance._id,
        loginTime: attendance.loginTime,
        logoutTime: attendance.logoutTime,
        duration: attendance.duration,
        status: attendance.status
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get attendance history for logged-in student
router.get('/history', authenticate, async (req, res) => {
  try {
    const student = req.student;
    const { startDate, endDate, limit = 30 } = req.query;

    let query = { student: student._id };

    if (startDate && endDate) {
      query.date = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }

    const attendance = await Attendance.find(query)
      .sort({ date: -1 })
      .limit(parseInt(limit))
      .populate('student', 'name studentId email');

    res.json({ attendance });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get attendance statistics
router.get('/stats', authenticate, async (req, res) => {
  try {
    const student = req.student;
    const { startDate, endDate } = req.query;

    let dateQuery = {};
    if (startDate && endDate) {
      dateQuery = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    } else {
      // Default to current month
      const now = new Date();
      const firstDay = new Date(now.getFullYear(), now.getMonth(), 1);
      dateQuery = {
        $gte: firstDay,
        $lte: now
      };
    }

    const attendance = await Attendance.find({
      student: student._id,
      date: dateQuery
    });

    const totalDays = attendance.length;
    const presentDays = attendance.filter(a => a.status === 'present').length;
    const partialDays = attendance.filter(a => a.status === 'partial').length;
    const totalHours = attendance.reduce((sum, a) => sum + (a.duration || 0), 0) / 60;

    res.json({
      totalDays,
      presentDays,
      partialDays,
      absentDays: totalDays - presentDays - partialDays,
      totalHours: Math.round(totalHours * 100) / 100,
      attendancePercentage: totalDays > 0 ? Math.round((presentDays / totalDays) * 100) : 0
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
