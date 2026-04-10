# Product Requirements Document (PRD)

## 1. Project Information
- Project Name: College Management System (Role-Based)
- Document Version: 2.0
- Date: April 10, 2026
- Stack: MERN (MongoDB, Express.js, React, Node.js) + HTML/CSS/JavaScript

## 2. Product Summary
Build a web application for college operations with strict role-based access control (RBAC) for four faculty/admin roles:
1. Fee-related Faculty
2. Student Attendance-related Faculty
3. Admin (view-all, read-only)
4. Student Information Faculty (course info, student email, enrollment number)

Students will not have login access in this system.

## 3. Problem Statement
Colleges often manage fee records, attendance, and student information in separate systems. This creates inconsistent data, manual rework, poor visibility, and weak access control. The product should centralize these operations while strictly limiting each role to only the data and actions it is allowed to access.

## 4. Goals and Objectives
- Provide one secure portal for fee, attendance, and student-information management.
- Enforce strict role-based access at both UI and API levels.
- Ensure fee faculty can access only fee data.
- Ensure attendance faculty can access only attendance data.
- Ensure student-information faculty can access only student academic/contact/enrollment data.
- Provide admin with full visibility across all modules, but read-only access.

## 5. Non-Goals (MVP)
- Student self-service portal or student login.
- Learning management features (assignments, exams, grading).
- Payroll/HR modules.
- Multi-college SaaS tenancy.

## 6. User Roles

### 6.1 Fee-related Faculty (`fee_faculty`)
- Access fee module only.
- Can create and update fee records and payment entries.
- Cannot access attendance or student-information management modules.

### 6.2 Attendance-related Faculty (`attendance_faculty`)
- Access attendance module only.
- Can mark and edit attendance for assigned classes/subjects.
- Cannot access fee or student-information management modules.

### 6.3 Admin (`admin_readonly`)
- Can view all data across fee, attendance, and student-information modules.
- Can access consolidated reports and dashboards.
- Cannot create, update, or delete any record.

### 6.4 Student Information Faculty (`student_info_faculty`)
- Access student-information module only.
- Can manage student course information, institutional email, and enrollment number.
- Cannot access fee transactions or attendance marking screens.

## 7. Permission Matrix

| Module / Action | Fee Faculty | Attendance Faculty | Admin (Read-only) | Student Info Faculty |
|---|---|---|---|---|
| Login/Logout | Yes | Yes | Yes | Yes |
| View Dashboard | Fee-only | Attendance-only | Global view | Student-info-only |
| View Basic Student Profile | Limited (for fee mapping) | Limited (for attendance mapping) | Full | Full |
| Create/Edit Fee Structure | Yes | No | No | No |
| Record/Update Fee Payments | Yes | No | No | No |
| View Fee Reports | Yes | No | Yes | No |
| Mark Attendance | No | Yes | No | No |
| Edit Attendance | No | Yes | No | No |
| View Attendance Reports | No | Yes | Yes | No |
| Create/Edit Course Info | No | No | No | Yes |
| Update Student Email | No | No | No | Yes |
| Update Enrollment Number | No | No | No | Yes |
| View Consolidated Reports | No | No | Yes | No |
| Export Reports | Fee only | Attendance only | All (read-only export) | Student info only |
| Create/Update/Delete Users | No | No | No | No |
| System Configuration Changes | No | No | No | No |

## 8. Functional Requirements

### 8.1 Authentication and Session
- Email/username + password login.
- JWT-based authentication (access token + refresh token recommended).
- Secure logout.
- Password hashing using bcrypt.
- Role claim included in access token.

### 8.2 Role-Based Access Control (RBAC)
- Every user account has exactly one role: `fee_faculty`, `attendance_faculty`, `admin_readonly`, or `student_info_faculty`.
- Frontend must show only allowed routes, pages, and menu items for the logged-in role.
- Backend must enforce role authorization on every protected API.
- Unauthorized requests return `403 Forbidden`.
- `admin_readonly` role must be blocked from `POST`, `PATCH`, `PUT`, and `DELETE` actions.

### 8.3 Fee Management Module
- Define fee categories/structures (tuition, lab, transport, etc.).
- Create and update student fee records by session/semester.
- Record full/partial payments.
- Show paid, pending, and due amounts.
- Search/filter by student, class, date, and payment status.

### 8.4 Attendance Management Module
- Mark attendance by date, class, and subject.
- Edit attendance entries with audit log tracking.
- View class-level and student-level attendance summaries.
- Filter by date range, class, and subject.

### 8.5 Student Information Management Module
- Create and update student course information.
- Create and update institutional student email.
- Create and update enrollment number.
- Search/filter student records by department, semester, and section.

### 8.6 Admin Oversight Module (Read-only)
- View all modules and records in read-only mode.
- View combined analytics and reports.
- Export reports without modifying source data.
- View audit logs.

### 8.7 Audit Logging
Track critical actions and access attempts:
- Login attempts
- Fee updates/payments
- Attendance edits
- Student-information updates (course/email/enrollment)
- Unauthorized access attempts

Audit log fields:
- Actor user ID
- Actor role
- Action type
- Module
- Target entity ID
- Timestamp
- IP (if available)

## 9. Non-Functional Requirements
- Security:
  - bcrypt password hashing.
  - JWT validation for all protected APIs.
  - Server-side role checks for every endpoint.
  - Input validation and sanitization.
  - Restricted CORS for trusted frontend origin.
  - HTTPS in production.
- Performance:
  - Typical dashboard/API response target: < 2 seconds under normal load.
- Reliability:
  - Clear error messaging and graceful failure handling.
- Maintainability:
  - Modular backend architecture (routes/controllers/services/middleware).
  - Reusable React components.

## 10. Suggested Technical Architecture

### 10.1 Frontend (React + HTML/CSS/JS)
- Role-based route guards and menu rendering.
- Protected routes:
  - `/fees/*` for `fee_faculty`
  - `/attendance/*` for `attendance_faculty`
  - `/student-info/*` for `student_info_faculty`
  - `/admin/*` for `admin_readonly` (read-only screens only)
- Disable/hide edit buttons for read-only roles.

### 10.2 Backend (Node.js + Express)
- API namespace: `/api/v1`
- Middleware chain:
  1. `authenticateToken`
  2. `authorizeRoles([...])`
  3. `enforceReadOnlyForAdmin` for mutating endpoints
- Centralized error handling and request validation.

### 10.3 Database (MongoDB + Mongoose)
Core collections:
- `users`
- `students`
- `course_enrollments`
- `fee_records`
- `payments`
- `attendance_records`
- `audit_logs`

## 11. High-Level Data Model (MVP)

### users
- `_id`
- `name`
- `email` (unique)
- `passwordHash`
- `role` (`fee_faculty`, `attendance_faculty`, `admin_readonly`, `student_info_faculty`)
- `isActive`
- `createdAt`, `updatedAt`

### students
- `_id`
- `name`
- `institutionalEmail`
- `enrollmentNumber` (unique)
- `rollNo` (optional unique)
- `department`
- `semester`
- `section`
- `academicSession`

### course_enrollments
- `_id`
- `studentId`
- `courseCode`
- `courseName`
- `semester`
- `academicSession`
- `updatedBy` (userId)

### fee_records
- `_id`
- `studentId`
- `session`
- `totalFee`
- `paidAmount`
- `dueAmount`
- `status` (`paid`, `partial`, `unpaid`)

### payments
- `_id`
- `feeRecordId`
- `studentId`
- `amount`
- `paymentDate`
- `paymentMode`
- `transactionRef`
- `receivedBy` (userId)

### attendance_records
- `_id`
- `studentId`
- `date`
- `classId`
- `subjectId`
- `status` (`present`, `absent`, `late`)
- `markedBy` (userId)

### audit_logs
- `_id`
- `actorUserId`
- `actorRole`
- `action`
- `module`
- `targetId`
- `metadata`
- `createdAt`

## 12. API Scope (MVP)

### Auth
- `POST /api/v1/auth/login`
- `POST /api/v1/auth/logout`
- `GET /api/v1/auth/me`

### Fee Module (`fee_faculty`)
- `GET /api/v1/fees/records`
- `POST /api/v1/fees/records`
- `PATCH /api/v1/fees/records/:id`
- `POST /api/v1/fees/payments`
- `GET /api/v1/fees/reports`

### Attendance Module (`attendance_faculty`)
- `POST /api/v1/attendance/mark`
- `PATCH /api/v1/attendance/:id`
- `GET /api/v1/attendance/class-summary`
- `GET /api/v1/attendance/student/:studentId`

### Student Information Module (`student_info_faculty`)
- `GET /api/v1/student-info/students`
- `POST /api/v1/student-info/students`
- `PATCH /api/v1/student-info/students/:id`
- `POST /api/v1/student-info/enrollments`
- `PATCH /api/v1/student-info/enrollments/:id`

### Admin Read-only Module (`admin_readonly`)
- `GET /api/v1/admin/overview`
- `GET /api/v1/admin/reports/combined`
- `GET /api/v1/admin/audit-logs`

Note: All mutating endpoints (`POST`, `PATCH`, `PUT`, `DELETE`) must return `403` for `admin_readonly`.

## 13. Core User Flows

### Flow A: Fee Faculty Login
1. User logs in as `fee_faculty`.
2. System returns token with role.
3. UI shows only fee routes/screens.
4. Attendance, student-info, and admin APIs/screens are blocked.

### Flow B: Attendance Faculty Login
1. User logs in as `attendance_faculty`.
2. UI shows only attendance module.
3. Fee, student-info, and admin features are blocked.

### Flow C: Student Information Faculty Login
1. User logs in as `student_info_faculty`.
2. UI shows only student-information module.
3. Fee and attendance modules are blocked.

### Flow D: Admin Read-only Login
1. User logs in as `admin_readonly`.
2. UI shows all modules in read-only mode.
3. Any write operation is blocked at backend with `403 Forbidden`.

### Flow E: Student Access
1. Students do not have system login access in MVP.
2. Any student-role authentication attempt should be rejected.

## 14. MVP Acceptance Criteria
- Role-based route visibility works for all 4 roles.
- Fee faculty can access only fee module data and actions.
- Attendance faculty can access only attendance module data and actions.
- Student-information faculty can access only course/email/enrollment data and actions.
- Admin can view all modules and reports but cannot perform any write action.
- Backend enforces authorization on every protected endpoint.
- Unauthorized access and write attempts return `403`.
- No student login functionality exists in MVP.

## 15. Milestones (Suggested)
1. Week 1: Finalize schemas, roles, and RBAC policy.
2. Week 2-3: Implement auth + role middleware + read-only admin guard.
3. Week 4: Build fee module APIs + UI.
4. Week 5: Build attendance module APIs + UI.
5. Week 6: Build student-information module APIs + UI.
6. Week 7: Build admin read-only dashboards/reports + audit logs.
7. Week 8: Test access-control edge cases, harden security, and prepare deployment.

## 16. Risks and Mitigations
- Risk: Frontend-only hiding of restricted modules.
  - Mitigation: Mandatory backend role checks per endpoint.
- Risk: Admin accidentally getting write permission.
  - Mitigation: Explicit read-only middleware for admin on all mutating routes.
- Risk: Unauthorized cross-module data access.
  - Mitigation: Enforce strict route-level and query-level authorization.

## 17. Future Enhancements
- Optional student login portal (view-only).
- Fine-grained permission policies beyond single-role model.
- Automated notifications for fee due/attendance alerts.
- Bulk import/export with validation workflows.
