const pool = require('./pool');
const bcrypt = require('bcryptjs');
const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../../.env') });

async function seed() {
  const client = await pool.connect();
  try {
    // Run schema
    const schema = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');
    await client.query(schema);
    console.log('✅ Schema created');

    // Seed Standards
    await client.query(`
      INSERT INTO standards (name, display_name, description) VALUES
      ('8th', '8th Standard', 'Foundation level Science and Mathematics for 8th standard students'),
      ('9th', '9th Standard', 'Intermediate Science and Mathematics building on 8th standard concepts'),
      ('10th', '10th Standard', 'Board exam preparation level Science and Mathematics for SSC')
      ON CONFLICT (name) DO NOTHING
    `);
    console.log('✅ Standards seeded');

    // Seed Courses
    await client.query(`
      INSERT INTO courses (standard_id, name, subject, description, total_fees, academic_year) VALUES
      (1, '8th Science', 'Science', 'Complete Science course covering Physics, Chemistry, Biology for 8th std', 8000.00, '2025-26'),
      (1, '8th Mathematics', 'Mathematics', 'Complete Mathematics course covering Algebra, Geometry, Arithmetic for 8th std', 8000.00, '2025-26'),
      (2, '9th Science', 'Science', 'Advanced Science course for 9th standard with practical focus', 10000.00, '2025-26'),
      (2, '9th Mathematics', 'Mathematics', 'Advanced Mathematics course for 9th standard with problem-solving', 10000.00, '2025-26'),
      (3, '10th Science', 'Science', 'Board exam focused Science course with complete SSC syllabus coverage', 12000.00, '2025-26'),
      (3, '10th Mathematics', 'Mathematics', 'Board exam focused Mathematics course with SSC pattern practice', 12000.00, '2025-26')
      ON CONFLICT DO NOTHING
    `);
    console.log('✅ Courses seeded');

    // Seed Admin User
    const adminHash = await bcrypt.hash('admin123', 10);
    await client.query(`
      INSERT INTO users (email, password_hash, role, first_name, last_name, phone) VALUES
      ('admin@pandhareclasses.com', $1, 'admin', 'Pandhare', 'Sir', '9876543210')
      ON CONFLICT (email) DO NOTHING
    `, [adminHash]);
    console.log('✅ Admin user seeded');

    // Seed Demo Students
    const studentHash = await bcrypt.hash('student123', 10);
    const students = [
      ['rahul@example.com', 'Rahul', 'Sharma', '9876500001'],
      ['priya@example.com', 'Priya', 'Patil', '9876500002'],
      ['amit@example.com', 'Amit', 'Deshmukh', '9876500003'],
      ['sneha@example.com', 'Sneha', 'Jadhav', '9876500004'],
      ['rohit@example.com', 'Rohit', 'More', '9876500005'],
    ];
    for (const [email, first, last, phone] of students) {
      await client.query(`
        INSERT INTO users (email, password_hash, role, first_name, last_name, phone) VALUES
        ($1, $2, 'student', $3, $4, $5)
        ON CONFLICT (email) DO NOTHING
      `, [email, studentHash, first, last, phone]);
    }
    console.log('✅ Demo students seeded');

    // Get user IDs
    const adminRes = await client.query(`SELECT id FROM users WHERE email='admin@pandhareclasses.com'`);
    const studentsRes = await client.query(`SELECT id, first_name FROM users WHERE role='student' ORDER BY id LIMIT 5`);
    const adminId = adminRes.rows[0]?.id;

    // Seed student profiles
    const standardMap = [1, 1, 2, 2, 3];
    for (let i = 0; i < studentsRes.rows.length; i++) {
      const s = studentsRes.rows[i];
      await client.query(`
        INSERT INTO student_profiles (user_id, standard_id, parent_name, parent_phone, school_name, city)
        VALUES ($1, $2, $3, $4, $5, 'Yeola')
        ON CONFLICT (user_id) DO NOTHING
      `, [s.id, standardMap[i], `Parent of ${s.first_name}`, `98765100${i}`, 'Yeola Vidyalaya']);
    }
    console.log('✅ Student profiles seeded');

    // Seed Enrollments & Fee Structure
    const courseMap = [1, 2, 3, 4, 5];
    for (let i = 0; i < studentsRes.rows.length; i++) {
      const s = studentsRes.rows[i];
      const courseId = courseMap[i];
      const res = await client.query(`
        INSERT INTO enrollments (student_id, course_id, academic_year, status)
        VALUES ($1, $2, '2025-26', 'active')
        ON CONFLICT DO NOTHING RETURNING id
      `, [s.id, courseId]);
      
      if (res.rows[0]) {
        const fees = [8000, 8000, 10000, 10000, 12000][i];
        const paid = [8000, 4000, 7000, 0, 6000][i];
        const status = paid >= fees ? 'paid' : paid > 0 ? 'partial' : 'pending';
        await client.query(`
          INSERT INTO fee_structure (enrollment_id, total_fees, amount_paid, due_date, status)
          VALUES ($1, $2, $3, '2026-03-31', $4)
          ON CONFLICT DO NOTHING
        `, [res.rows[0].id, fees, paid, status]);
        
        if (paid > 0) {
          await client.query(`
            INSERT INTO payments (student_id, enrollment_id, amount, payment_method, status, recorded_by)
            VALUES ($1, $2, $3, 'cash', 'completed', $4)
          `, [s.id, res.rows[0].id, paid, adminId]);
        }
      }
    }
    console.log('✅ Enrollments & fees seeded');

    // Seed Progress Reports
    const exams = ['Unit Test 1', 'Mid Term', 'Unit Test 2'];
    for (let i = 0; i < studentsRes.rows.length; i++) {
      const s = studentsRes.rows[i];
      for (const exam of exams) {
        const marks = Math.floor(Math.random() * 30) + 65;
        await client.query(`
          INSERT INTO progress_reports (student_id, course_id, exam_name, exam_date, marks_obtained, total_marks, grade, recorded_by)
          VALUES ($1, $2, $3, NOW() - interval '${Math.floor(Math.random()*90)} days', $4, 100, $5, $6)
        `, [s.id, courseMap[i], exam, marks, marks >= 90 ? 'A+' : marks >= 75 ? 'A' : marks >= 60 ? 'B' : 'C', adminId]);
      }
    }
    console.log('✅ Progress reports seeded');

    // Seed Announcements
    await client.query(`
      INSERT INTO announcements (title, content, type, priority, is_pinned, published_by) VALUES
      ('Welcome to Academic Year 2025-26', 'Dear students and parents, we welcome you to the new academic year. Classes begin from June 15, 2025. Let us make this year exceptional!', 'general', 10, true, $1),
      ('Unit Test 1 Schedule Released', 'Unit Test 1 for all standards will be conducted from July 20-25, 2025. Detailed timetable available at the institute.', 'exam', 8, false, $1),
      ('Independence Day Celebration', 'Join us for our annual Independence Day celebration on August 15. Cultural programs and patriotic activities planned.', 'event', 5, false, $1),
      ('Diwali Vacation Notice', 'Institute will remain closed from October 20 to November 3 for Diwali vacation. Classes resume November 4.', 'holiday', 7, false, $1),
      ('Outstanding Board Results!', 'Congratulations! 95% of our 10th standard students scored above 80% in SSC board exams. 12 students scored above 95%.', 'result', 9, true, $1)
      ON CONFLICT DO NOTHING
    `, [adminId]);
    console.log('✅ Announcements seeded');

    // Seed Calendar Events
    await client.query(`
      INSERT INTO calendar_events (title, description, event_type, start_date, end_date, color, created_by) VALUES
      ('Classes Begin', 'New academic year classes start', 'event', '2025-06-15', '2025-06-15', '#22c55e', $1),
      ('Unit Test 1', 'First unit test for all standards', 'exam', '2025-07-20', '2025-07-25', '#ef4444', $1),
      ('Independence Day', 'National holiday and celebration', 'holiday', '2025-08-15', '2025-08-15', '#f59e0b', $1),
      ('Mid Term Exam', 'Mid-term examination week', 'exam', '2025-09-15', '2025-09-20', '#ef4444', $1),
      ('Dussehra', 'Festival holiday', 'holiday', '2025-10-02', '2025-10-03', '#f59e0b', $1),
      ('Diwali Vacation', 'Diwali break', 'holiday', '2025-10-20', '2025-11-03', '#f59e0b', $1),
      ('Unit Test 2', 'Second unit test for all standards', 'exam', '2025-11-20', '2025-11-25', '#ef4444', $1),
      ('Annual Day', 'Annual day celebration and prize distribution', 'event', '2025-12-20', '2025-12-20', '#8b5cf6', $1),
      ('Christmas Break', 'Winter vacation', 'holiday', '2025-12-25', '2026-01-01', '#f59e0b', $1),
      ('Pre-Board Exam (10th)', 'Pre-board exam for 10th standard', 'exam', '2026-01-15', '2026-01-25', '#ef4444', $1),
      ('Final Exam', 'Final examination for all standards', 'exam', '2026-02-20', '2026-03-05', '#ef4444', $1),
      ('SSC Board Exam', 'Board examination for 10th standard', 'exam', '2026-03-01', '2026-03-25', '#dc2626', $1),
      ('Results Declaration', 'Annual results and report cards', 'result', '2026-04-15', '2026-04-15', '#22c55e', $1)
      ON CONFLICT DO NOTHING
    `, [adminId]);
    console.log('✅ Calendar events seeded');

    console.log('\n🎉 Database seeded successfully!');
    console.log('Admin login: admin@pandhareclasses.com / admin123');
    console.log('Student login: rahul@example.com / student123');
  } catch (err) {
    console.error('❌ Seed error:', err);
  } finally {
    client.release();
    await pool.end();
  }
}

seed();
