import "dotenv/config";
import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, serverTimestamp } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: process.env.VITE_FIREBASE_API_KEY,
  authDomain: process.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: process.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.VITE_FIREBASE_APP_ID,
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

async function create(collectionName, data) {
  const ref = await addDoc(collection(db, collectionName), {
    ...data,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return ref.id;
}

async function seed() {
  const nursery = await create('classes', { name: 'Nursery', section: 'A', monthlyFee: 3500, room: 'Room 1' });
  const one = await create('classes', { name: '1st', section: 'A', monthlyFee: 4500, room: 'Room 2' });
  const matric = await create('classes', { name: 'Matric', section: 'Science', monthlyFee: 8500, room: 'Room 8' });

  await create('teachers', { name: 'Ayesha Khan', email: 'ayesha@school.com', phone: '0300-1111111', subjects: ['English', 'Urdu'], classNames: ['Nursery', '1st'] });
  await create('teachers', { name: 'Bilal Ahmed', email: 'bilal@school.com', phone: '0300-2222222', subjects: ['Math', 'Physics'], classNames: ['Matric'] });

  const s1 = await create('students', { name: 'Ali Raza', fatherName: 'Muhammad Raza', classId: one, phone: '0301-1234567', address: 'Faisalabad', feeStatus: 'paid' });
  const s2 = await create('students', { name: 'Fatima Noor', fatherName: 'Shahid Noor', classId: nursery, phone: '0302-1234567', address: 'Faisalabad', feeStatus: 'unpaid' });
  const s3 = await create('students', { name: 'Hassan Ali', fatherName: 'Imran Ali', classId: matric, phone: '0303-1234567', address: 'Faisalabad', feeStatus: 'paid' });

  await create('fees', { studentId: s1, studentName: 'Ali Raza', month: '2026-05', amount: 4500, status: 'paid', note: 'JazzCash received' });
  await create('fees', { studentId: s2, studentName: 'Fatima Noor', month: '2026-05', amount: 3500, status: 'unpaid', note: 'Reminder sent' });
  await create('fees', { studentId: s3, studentName: 'Hassan Ali', month: '2026-05', amount: 8500, status: 'paid', note: 'Cash received' });

  await create('attendance', { studentId: s1, studentName: 'Ali Raza', classId: one, date: '2026-05-17', status: 'present' });
  await create('attendance', { studentId: s2, studentName: 'Fatima Noor', classId: nursery, date: '2026-05-17', status: 'absent' });
  await create('attendance', { studentId: s3, studentName: 'Hassan Ali', classId: matric, date: '2026-05-17', status: 'present' });

  await create('results', { studentId: s1, studentName: 'Ali Raza', exam: 'Mid Term', subject: 'Math', marks: 82, totalMarks: 100, grade: 'A' });
  await create('results', { studentId: s2, studentName: 'Fatima Noor', exam: 'Mid Term', subject: 'English', marks: 75, totalMarks: 100, grade: 'B' });

  await create('announcements', { title: 'Summer Timings', message: 'School timing from Monday will be 7:30 AM to 12:30 PM.' });
  await create('announcements', { title: 'Fee Reminder', message: 'Please clear May fees before 25 May.' });

  console.log('Seed completed successfully.');
}

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
