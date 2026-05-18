# Firestore Structure

## users/{uid}
```json
{
  "name": "School Admin",
  "email": "admin@school.com",
  "role": "admin | teacher | parent",
  "status": "active",
  "createdAt": "timestamp",
  "updatedAt": "timestamp"
}
```

## students/{studentId}
```json
{
  "name": "Ali Raza",
  "fatherName": "Muhammad Raza",
  "classId": "classes doc id",
  "phone": "0300-0000000",
  "address": "Faisalabad",
  "feeStatus": "paid | unpaid",
  "parentUid": "optional Firebase Auth uid"
}
```

## teachers/{teacherId}
```json
{
  "name": "Ayesha Khan",
  "email": "ayesha@school.com",
  "phone": "0300-0000000",
  "subjects": ["English", "Urdu"],
  "classNames": ["Nursery", "1st"],
  "userUid": "optional Firebase Auth uid"
}
```

## classes/{classId}
```json
{
  "name": "Matric",
  "section": "Science",
  "monthlyFee": 8500,
  "room": "Room 8"
}
```

## attendance/{attendanceId}
```json
{
  "studentId": "students doc id",
  "studentName": "Ali Raza",
  "classId": "classes doc id",
  "date": "2026-05-17",
  "status": "present | absent | leave"
}
```

## fees/{feeId}
```json
{
  "studentId": "students doc id",
  "studentName": "Ali Raza",
  "month": "2026-05",
  "amount": 4500,
  "status": "paid | unpaid",
  "note": "Cash received"
}
```

## results/{resultId}
```json
{
  "studentId": "students doc id",
  "studentName": "Ali Raza",
  "exam": "Mid Term",
  "subject": "Math",
  "marks": 82,
  "totalMarks": 100,
  "grade": "A"
}
```

## announcements/{announcementId}
```json
{
  "title": "Summer Timings",
  "message": "School timing will be 7:30 AM to 12:30 PM."
}
```
