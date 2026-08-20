require('dotenv').config();
const mongoose = require('mongoose');
const Patient = require('./models/Patient');
const Doctor = require('./models/Doctor');
const Appointment = require('./models/Appointment');

const runSeed = async () => {
  try {
    const mongoURI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/medcare_db';
    console.log('[Seed] Connecting to MongoDB...');
    await mongoose.connect(mongoURI);
    console.log('[Seed] Database connected successfully.');

    // Clear existing seed data if present (optional safety cleanup)
    await Patient.deleteMany({ email: 'alex.morgan@example.com' });
    await Doctor.deleteMany({ email: 'dr.clara.oswald@medcareplus.com' });

    // 1. Create sample Patient
    const samplePatient = new Patient({
      name: 'Alex Morgan',
      email: 'alex.morgan@example.com',
      phone: '+1-555-0192',
      bloodGroup: 'O+',
      age: 29,
    });
    const savedPatient = await samplePatient.save();
    console.log(`[Seed] Patient created successfully. _id: ${savedPatient._id}`);

    // 2. Create sample Doctor
    const sampleDoctor = new Doctor({
      name: 'Dr. Clara Oswald',
      email: 'dr.clara.oswald@medcareplus.com',
      specialisation: 'Cardiology',
      available: true,
    });
    const savedDoctor = await sampleDoctor.save();
    console.log(`[Seed] Doctor created successfully. _id: ${savedDoctor._id}`);

    // 3. Create sample Appointment referencing Patient and Doctor _ids
    const sampleAppointment = new Appointment({
      patientId: savedPatient._id,
      doctorId: savedDoctor._id,
      date: '2026-09-01',
      timeSlot: '10:30 AM',
      status: 'confirmed',
      reason: 'Routine cardiovascular checkup and consultation.',
    });
    const savedAppointment = await sampleAppointment.save();
    console.log(`[Seed] Appointment created successfully. _id: ${savedAppointment._id}`);

    console.log('\n==================================================');
    console.log('SEED EXECUTION SUMMARY:');
    console.log(`- Patient ID:     ${savedPatient._id}`);
    console.log(`- Doctor ID:      ${savedDoctor._id}`);
    console.log(`- Appointment ID: ${savedAppointment._id}`);
    console.log('==================================================\n');

    await mongoose.connection.close();
    console.log('[Seed] Database connection closed.');
    process.exit(0);
  } catch (error) {
    console.error('[Seed Error]:', error);
    process.exit(1);
  }
};

runSeed();
