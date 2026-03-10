import mongoose from 'mongoose';

const attendanceSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Student',
    required: true
  },
  studentId: {
    type: String,
    required: true
  },
  date: {
    type: Date,
    required: true,
    default: Date.now
  },
  loginTime: {
    type: Date,
    required: true
  },
  logoutTime: {
    type: Date,
    default: null
  },
  status: {
    type: String,
    enum: ['present', 'absent', 'partial'],
    default: 'present'
  },
  duration: {
    type: Number, // Duration in minutes
    default: 0
  },
  notes: {
    type: String,
    trim: true
  }
}, {
  timestamps: true
});

// Index for efficient queries
attendanceSchema.index({ student: 1, date: 1 });
attendanceSchema.index({ date: 1 });

// Calculate duration before saving
attendanceSchema.pre('save', function(next) {
  if (this.logoutTime && this.loginTime) {
    const durationMs = this.logoutTime - this.loginTime;
    this.duration = Math.round(durationMs / (1000 * 60)); // Convert to minutes
    if (this.duration < 30) {
      this.status = 'partial';
    }
  }
  next();
});

const Attendance = mongoose.model('Attendance', attendanceSchema);

export default Attendance;
