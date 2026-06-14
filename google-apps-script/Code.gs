// ================================================
// AEMS Student Portal - Google Apps Script Backend
// File: Code.gs
// Deploy as Web App: Execute as Me, Anyone can access
// ================================================

const SPREADSHEET_ID = 'YOUR_GOOGLE_SHEET_ID_HERE';
const ADMIN_USERNAME = 'admin';
const ADMIN_PASSWORD = 'Admin@AEMS2024'; // Change in production

// -------- CORS Helper --------
function setCORSHeaders(output) {
  return output
    .setMimeType(ContentService.MimeType.JSON)
    .addHeader('Access-Control-Allow-Origin', '*')
    .addHeader('Access-Control-Allow-Methods', 'GET, POST')
    .addHeader('Access-Control-Allow-Headers', 'Content-Type');
}

// -------- Main Entry Points --------
function doGet(e) {
  const action = e.parameter.action;
  let result;

  try {
    switch (action) {
      case 'login':
        result = loginStudent(e.parameter.username, e.parameter.password);
        break;
      case 'getStudent':
        result = getStudentData(e.parameter.username);
        break;
      case 'getNotifications':
        result = getNotifications(e.parameter.course);
        break;
      case 'getMaterials':
        result = getStudyMaterials(e.parameter.course);
        break;
      case 'getAttendance':
        result = getAttendance(e.parameter.username);
        break;
      case 'getTests':
        result = getMockTests(e.parameter.course);
        break;
      case 'adminLogin':
        result = adminLogin(e.parameter.username, e.parameter.password);
        break;
      case 'getAllStudents':
        result = getAllStudents(e.parameter.token);
        break;
      case 'getDashboardStats':
        result = getDashboardStats(e.parameter.token);
        break;
      default:
        result = { success: false, error: 'Unknown action' };
    }
  } catch (err) {
    result = { success: false, error: err.message };
  }

  return setCORSHeaders(
    ContentService.createTextOutput(JSON.stringify(result))
  );
}

function doPost(e) {
  let body;
  try {
    body = JSON.parse(e.postData.contents);
  } catch {
    return setCORSHeaders(
      ContentService.createTextOutput(JSON.stringify({ success: false, error: 'Invalid JSON' }))
    );
  }

  let result;
  try {
    switch (body.action) {
      case 'addStudent':
        result = addStudent(body.data, body.token);
        break;
      case 'updateStudent':
        result = updateStudent(body.username, body.data, body.token);
        break;
      case 'deleteStudent':
        result = deleteStudent(body.username, body.token);
        break;
      case 'updateAttendance':
        result = updateAttendance(body.username, body.date, body.status, body.token);
        break;
      case 'updateProgress':
        result = updateProgress(body.username, body.progress, body.token);
        break;
      case 'issueCertificate':
        result = issueCertificate(body.username, body.link, body.token);
        break;
      case 'sendNotification':
        result = addNotification(body.data, body.token);
        break;
      case 'uploadMaterial':
        result = addStudyMaterial(body.data, body.token);
        break;
      case 'saveTestResult':
        result = saveTestResult(body.data);
        break;
      case 'changePassword':
        result = changePassword(body.username, body.oldPassword, body.newPassword);
        break;
      default:
        result = { success: false, error: 'Unknown action' };
    }
  } catch (err) {
    result = { success: false, error: err.message };
  }

  return setCORSHeaders(
    ContentService.createTextOutput(JSON.stringify(result))
  );
}

// -------- Authentication --------
function loginStudent(username, password) {
  const sheet = getSheet('Students');
  const data = sheet.getDataRange().getValues();

  for (let i = 1; i < data.length; i++) {
    if (data[i][0] === username && data[i][1] === password) {
      if (data[i][12] !== 'Active') {
        return { success: false, error: 'Account is inactive. Contact support.' };
      }
      return {
        success: true,
        student: {
          username: data[i][0],
          name: data[i][2],
          enrollmentNo: data[i][3],
          mobile: data[i][4],
          email: data[i][5],
          course: data[i][6],
          admissionDate: data[i][7],
          attendance: data[i][8],
          progress: data[i][9],
          certificateLink: data[i][10],
          photoURL: data[i][11],
          status: data[i][12],
        }
      };
    }
  }
  return { success: false, error: 'Invalid username or password.' };
}

function adminLogin(username, password) {
  if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
    return { success: true, role: 'admin', token: generateToken() };
  }
  return { success: false, error: 'Invalid admin credentials.' };
}

function generateToken() {
  // Simple token - use proper JWT in production
  return Utilities.base64Encode(
    ADMIN_USERNAME + ':' + new Date().getTime() + ':' + Math.random()
  );
}

// -------- Student Operations --------
function getStudentData(username) {
  const sheet = getSheet('Students');
  const data = sheet.getDataRange().getValues();

  for (let i = 1; i < data.length; i++) {
    if (data[i][0] === username) {
      return {
        success: true,
        student: {
          username: data[i][0],
          name: data[i][2],
          enrollmentNo: data[i][3],
          mobile: data[i][4],
          email: data[i][5],
          course: data[i][6],
          admissionDate: data[i][7],
          attendance: data[i][8],
          progress: data[i][9],
          certificateLink: data[i][10],
          photoURL: data[i][11],
          status: data[i][12],
        }
      };
    }
  }
  return { success: false, error: 'Student not found.' };
}

function getAllStudents(token) {
  // TODO: validate token in production
  const sheet = getSheet('Students');
  const data = sheet.getDataRange().getValues();
  const headers = data[0];
  const students = [];

  for (let i = 1; i < data.length; i++) {
    if (data[i][0]) {
      students.push({
        username: data[i][0],
        name: data[i][2],
        enrollmentNo: data[i][3],
        mobile: data[i][4],
        email: data[i][5],
        course: data[i][6],
        admissionDate: data[i][7],
        attendance: data[i][8],
        progress: data[i][9],
        certificateLink: data[i][10],
        photoURL: data[i][11],
        status: data[i][12],
      });
    }
  }
  return { success: true, students };
}

function addStudent(data, token) {
  const sheet = getSheet('Students');
  sheet.appendRow([
    data.username,
    data.password,
    data.name,
    data.enrollmentNo,
    data.mobile,
    data.email,
    data.course,
    data.admissionDate || new Date().toLocaleDateString('en-IN'),
    data.attendance || '0%',
    data.progress || '0%',
    data.certificateLink || '',
    data.photoURL || '',
    data.status || 'Active',
  ]);
  return { success: true, message: 'Student added successfully.' };
}

function updateStudent(username, data, token) {
  const sheet = getSheet('Students');
  const rows = sheet.getDataRange().getValues();

  for (let i = 1; i < rows.length; i++) {
    if (rows[i][0] === username) {
      const row = i + 1;
      if (data.name !== undefined) sheet.getRange(row, 3).setValue(data.name);
      if (data.mobile !== undefined) sheet.getRange(row, 5).setValue(data.mobile);
      if (data.email !== undefined) sheet.getRange(row, 6).setValue(data.email);
      if (data.course !== undefined) sheet.getRange(row, 7).setValue(data.course);
      if (data.attendance !== undefined) sheet.getRange(row, 9).setValue(data.attendance);
      if (data.progress !== undefined) sheet.getRange(row, 10).setValue(data.progress);
      if (data.certificateLink !== undefined) sheet.getRange(row, 11).setValue(data.certificateLink);
      if (data.photoURL !== undefined) sheet.getRange(row, 12).setValue(data.photoURL);
      if (data.status !== undefined) sheet.getRange(row, 13).setValue(data.status);
      return { success: true, message: 'Student updated.' };
    }
  }
  return { success: false, error: 'Student not found.' };
}

function deleteStudent(username, token) {
  const sheet = getSheet('Students');
  const rows = sheet.getDataRange().getValues();

  for (let i = 1; i < rows.length; i++) {
    if (rows[i][0] === username) {
      sheet.deleteRow(i + 1);
      return { success: true, message: 'Student deleted.' };
    }
  }
  return { success: false, error: 'Student not found.' };
}

function changePassword(username, oldPassword, newPassword) {
  const sheet = getSheet('Students');
  const rows = sheet.getDataRange().getValues();

  for (let i = 1; i < rows.length; i++) {
    if (rows[i][0] === username) {
      if (rows[i][1] !== oldPassword) {
        return { success: false, error: 'Current password is incorrect.' };
      }
      sheet.getRange(i + 1, 2).setValue(newPassword);
      return { success: true, message: 'Password changed successfully.' };
    }
  }
  return { success: false, error: 'Student not found.' };
}

// -------- Attendance --------
function getAttendance(username) {
  const sheet = getSheet('Attendance');
  if (!sheet) return { success: true, records: [] };

  const data = sheet.getDataRange().getValues();
  const records = [];

  for (let i = 1; i < data.length; i++) {
    if (data[i][0] === username) {
      records.push({ date: data[i][1], status: data[i][2] });
    }
  }
  return { success: true, records };
}

function updateAttendance(username, date, status, token) {
  const sheet = getOrCreateSheet('Attendance', ['Username', 'Date', 'Status']);
  sheet.appendRow([username, date, status]);
  return { success: true, message: 'Attendance updated.' };
}

// -------- Progress --------
function updateProgress(username, progress, token) {
  return updateStudent(username, { progress: progress + '%' }, token);
}

// -------- Certificates --------
function issueCertificate(username, link, token) {
  return updateStudent(username, { certificateLink: link }, token);
}

// -------- Notifications --------
function getNotifications(course) {
  const sheet = getSheet('Notifications');
  if (!sheet) return { success: true, notifications: [] };

  const data = sheet.getDataRange().getValues();
  const notifications = [];

  for (let i = 1; i < data.length; i++) {
    if (!data[i][0]) continue;
    if (!data[i][4] || data[i][4] === course || data[i][4] === 'All') {
      notifications.push({
        id: data[i][0],
        title: data[i][1],
        message: data[i][2],
        type: data[i][3],
        course: data[i][4],
        date: data[i][5],
      });
    }
  }
  return { success: true, notifications: notifications.reverse() };
}

function addNotification(data, token) {
  const sheet = getOrCreateSheet('Notifications', ['ID', 'Title', 'Message', 'Type', 'Course', 'Date']);
  const id = 'notif_' + new Date().getTime();
  sheet.appendRow([id, data.title, data.message, data.type || 'general', data.course || 'All', new Date().toLocaleDateString('en-IN')]);
  return { success: true, message: 'Notification sent.' };
}

// -------- Study Materials --------
function getStudyMaterials(course) {
  const sheet = getSheet('Materials');
  if (!sheet) return { success: true, materials: [] };

  const data = sheet.getDataRange().getValues();
  const materials = [];

  for (let i = 1; i < data.length; i++) {
    if (!data[i][0]) continue;
    if (!course || data[i][5] === course || data[i][5] === 'All') {
      materials.push({
        id: data[i][0],
        title: data[i][1],
        type: data[i][2],
        driveLink: data[i][3],
        size: data[i][4],
        course: data[i][5],
        uploadDate: data[i][6],
      });
    }
  }
  return { success: true, materials };
}

function addStudyMaterial(data, token) {
  const sheet = getOrCreateSheet('Materials', ['ID', 'Title', 'Type', 'DriveLink', 'Size', 'Course', 'UploadDate']);
  const id = 'mat_' + new Date().getTime();
  sheet.appendRow([id, data.title, data.type, data.driveLink, data.size || '', data.course || 'All', new Date().toLocaleDateString('en-IN')]);
  return { success: true, message: 'Material added.' };
}

// -------- Mock Tests --------
function getMockTests(course) {
  const sheet = getSheet('Tests');
  if (!sheet) return { success: true, tests: [] };

  const data = sheet.getDataRange().getValues();
  const tests = [];

  for (let i = 1; i < data.length; i++) {
    if (!data[i][0]) continue;
    if (!course || data[i][3] === course || data[i][3] === 'All') {
      tests.push({
        id: data[i][0],
        title: data[i][1],
        duration: data[i][2],
        course: data[i][3],
        totalQuestions: data[i][4],
        passingScore: data[i][5],
      });
    }
  }
  return { success: true, tests };
}

function saveTestResult(data) {
  const sheet = getOrCreateSheet('TestResults', ['TestID', 'Username', 'Score', 'Total', 'Percentage', 'Passed', 'Date', 'TimeTaken']);
  sheet.appendRow([data.testId, data.username, data.score, data.total, data.percentage, data.passed, new Date().toLocaleDateString('en-IN'), data.timeTaken || 0]);
  return { success: true, message: 'Result saved.' };
}

// -------- Dashboard Stats --------
function getDashboardStats(token) {
  const studentSheet = getSheet('Students');
  const data = studentSheet.getDataRange().getValues();

  let total = 0, active = 0, certificates = 0;
  const courses = {};

  for (let i = 1; i < data.length; i++) {
    if (!data[i][0]) continue;
    total++;
    if (data[i][12] === 'Active') active++;
    if (data[i][10]) certificates++;
    const course = data[i][6];
    courses[course] = (courses[course] || 0) + 1;
  }

  return {
    success: true,
    stats: {
      totalStudents: total,
      activeStudents: active,
      certificatesIssued: certificates,
      courseWise: courses,
    }
  };
}

// -------- Sheet Helpers --------
function getSheet(name) {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  return ss.getSheetByName(name);
}

function getOrCreateSheet(name, headers) {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
    sheet.appendRow(headers);
  }
  return sheet;
}

// -------- Setup Function (run once) --------
function setupSheets() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);

  // Students sheet
  let studentsSheet = ss.getSheetByName('Students');
  if (!studentsSheet) {
    studentsSheet = ss.insertSheet('Students');
    studentsSheet.appendRow(['Username', 'Password', 'Name', 'EnrollmentNo', 'Mobile', 'Email', 'Course', 'AdmissionDate', 'Attendance', 'Progress', 'CertificateLink', 'PhotoURL', 'Status']);
    // Add sample student
    studentsSheet.appendRow(['student01', '123456', 'Rahul Kumar', 'AEMS001', '9876543210', 'rahul@gmail.com', 'CCC', '01-06-2026', '90%', '75%', '', '', 'Active']);
  }

  // Other sheets
  getOrCreateSheet('Attendance', ['Username', 'Date', 'Status']);
  getOrCreateSheet('Notifications', ['ID', 'Title', 'Message', 'Type', 'Course', 'Date']);
  getOrCreateSheet('Materials', ['ID', 'Title', 'Type', 'DriveLink', 'Size', 'Course', 'UploadDate']);
  getOrCreateSheet('Tests', ['ID', 'Title', 'Duration', 'Course', 'TotalQuestions', 'PassingScore']);
  getOrCreateSheet('TestResults', ['TestID', 'Username', 'Score', 'Total', 'Percentage', 'Passed', 'Date', 'TimeTaken']);

  Logger.log('✅ All sheets created successfully!');
}
