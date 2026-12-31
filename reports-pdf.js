

// const { jsPDF } = require("jspdf");
// require("jspdf-autotable");
module.exports = {
  // getShiftsEmployeesDetailReportPdf: getShiftsEmployeesDetailReportPdf,
  // getAttendanceSummaryReportPdf: getAttendanceSummaryReportPdf,
  // lateAttendanceReportPdf: lateAttendanceReportPdf,
  // leaveMonthlyPayrollReportPdf: leaveMonthlyPayrollReportPdf,
  // leavesDetailedReportPdf: leavesDetailedReportPdf,
  // getAttendanceDetailedLeaveReportPdf: getAttendanceDetailedLeaveReportPdf,
  // getESIReportPdf: getESIReportPdf,
  // getLateAttendanceReportPdf: getLateAttendanceReportPdf,
  // getOverTimeReportPdf:getOverTimeReportPdf,
  // getEmployeeWiseAdvanceSalaryReportAdminPDF:getEmployeeWiseAdvanceSalaryReportAdminPDF,
  // getEmployeeUtilizedLeaveCountAdminReportPDF:getEmployeeUtilizedLeaveCountAdminReportPDF,
  // getMissedOutPunchesReportPdf:getMissedOutPunchesReportPdf,
  // getWorkingPayableDaysReportPdf:getWorkingPayableDaysReportPdf,
  // getCalendarPayableDaysReportPdf:getCalendarPayableDaysReportPdf

};
function PDFGenerator(
  companyName,
  companyDetails,
  reportName,
  tabdata,
  columns
) {
  // const data = tabdata.list;
  // const doc = new jsPDF();
  // const pageWidth = doc.internal.pageSize.getWidth();
  // const currentDate = tabdata.report_date; // Format: dd/mm/yyyy

  // // Add serial numbers to the array
  // const dataWithSNo = data.map((item, index) => ({
  //   sno: index + 1,
  //   ...item,
  // }));

  // doc.autoTable({
  //   columns: columns,
  //   body: dataWithSNo,
  //   styles: { halign: "center" },
  //   headStyles: { fillColor: [22, 160, 133] },
  //   margin: { top: 30 },
  //   didDrawPage: (data) => {
  //     // Add report name and date
  //     doc.setFontSize(12);
  //     const reportText = `Report: ${reportName}`;
  //     const dateText = `Date: ${currentDate}`;
  //     const textStartPosition = 10;

  //     doc.text(reportText, textStartPosition, 10);
  //     doc.text(dateText, textStartPosition, 20);

  //     // Add horizontal line
  //     const lineYPosition = 25;
  //     doc.line(10, lineYPosition, pageWidth - 10, lineYPosition);
  //   },
  // });

  // return doc.output("arraybuffer");
}

function PDFGeneratorLandscape(
  companyName,
  companyDetails,
  reportName,
  tabdata,
  columns
) {
  // const data = tabdata.list;
  // const doc = new jsPDF({ orientation: "landscape" }); // Set landscape orientation
  // const pageWidth = doc.internal.pageSize.getWidth();
  // const currentDate = tabdata.report_date; // Format: dd/mm/yyyy

  // // Add serial numbers to the array
  // const dataWithSNo = data.map((item, index) => ({
  //   sno: index + 1,
  //   ...item,
  // }));

  // doc.autoTable({
  //   columns: columns,
  //   body: dataWithSNo,
  //   styles: { halign: "center" },
  //   headStyles: { fillColor: [22, 160, 133] },
  //   margin: { top: 30 },
  //   didDrawPage: (data) => {
  //     // Add report name and date
  //     doc.setFontSize(12);
  //     const reportText = `Report: ${reportName}`;
  //     const dateText = `Date: ${currentDate}`;
  //     const textStartPosition = 10;

  //     doc.text(reportText, textStartPosition, 10);
  //     doc.text(dateText, textStartPosition, 20);

  //     // Add horizontal line
  //     const lineYPosition = 25;
  //     doc.line(10, lineYPosition, pageWidth - 10, lineYPosition);
  //   },
  // });

  // return doc.output("arraybuffer");
}

/** shift wise employee detailed report */
async function getShiftsEmployeesDetailReportPdf(req, res) {
  const tabdata = req.body;
  const cname = req.body.companyName;
  const columns = [
    { header: "S.No", dataKey: "sno" },
    { header: "Shift Name", dataKey: "shiftname" },
    { header: "Employee Name", dataKey: "empname" },
    { header: "Status", dataKey: "status" },
  ];

  const pdfData = PDFGenerator(
    cname,
    "1234 Main St, Anytown",
    "Shift wise report",
    tabdata,
    columns
  );
  res.setHeader("Content-Type", "application/pdf");
  res.setHeader(
    "Content-Disposition",
    'attachment; filename="shift_wise_report.pdf"'
  );
  res.send(Buffer.from(pdfData));
}

/**get Attendance Summary Report pdf */
async function getAttendanceSummaryReportPdf(req, res) {
  const tabdata = req.body;
  const cname = req.body.companyName;
  const columns = [
    { header: "S.No", dataKey: "sno" },
    { header: "Employee Name", dataKey: "empname" },
    { header: "Date", dataKey: "attendancedate" },
    { header: "First In", dataKey: "firstlogintime" },
    { header: "Last Out", dataKey: "lastlogouttime" },
    { header: "Total Hrs", dataKey: "totalhours" },
    { header: "Productive Hrs", dataKey: "productivehours" },
    { header: "OT Hrs", dataKey: "overtime_minutes" },
    { header: "Permission Hrs", dataKey: "permissionhours" },
  ];

  const pdfData = PDFGenerator(
    cname,
    "1234 Main St, Anytown",
    "Attendance summary report",
    tabdata,
    columns
  );
  res.setHeader("Content-Type", "application/pdf");
  res.setHeader(
    "Content-Disposition",
    'attachment; filename="att_summary_report.pdf"'
  );
  res.send(Buffer.from(pdfData));
}

/**get Attendance Summary Report pdf */
async function getOverTimeReportPdf(req, res) {
  const tabdata = req.body;
  const cname = req.body.companyName;
  const columns = [
    { header: "S.No", dataKey: "sno" },
    {header: "Employee ID", dataKey: "employeeid" },
    { header: "Employee Name", dataKey: "empname" },
    {header: "Location", dataKey: "location" },
    {header: "OT", dataKey: "total_overtime_hours" },
  
  ];

  const pdfData = PDFGenerator(
    cname,
    "1234 Main St, Anytown",
    "Overtime report",
    tabdata,
    columns
  );
  res.setHeader("Content-Type", "application/pdf");
  res.setHeader(
    "Content-Disposition",
    'attachment; filename="ot_report.pdf"'
  );
  res.send(Buffer.from(pdfData));
}

/**late Attendance Report pdf */
async function lateAttendanceReportPdf(req, res) {
  const tabdata = req.body;
  const cname = req.body.companyName;
  const columns = [
    { header: "S.No", dataKey: "sno" },
    { header: "Emp ID", dataKey: "empid" },
    { header: "Employee Name", dataKey: "empname" },
    { header: "Shift", dataKey: "shiftname" },
    { header: "Date", dataKey: "attendancedate" },
    { header: "Shift In Time", dataKey: "shiftstarttime" },
    { header: "In Time", dataKey: "actual_in_time" },
    { header: "Late Hours", dataKey: "latehours" },
  ];

  const pdfData = PDFGenerator(
    cname,
    "1234 Main St, Anytown",
    "Late attendance report",
    tabdata,
    columns
  );
  res.setHeader("Content-Type", "application/pdf");
  res.setHeader(
    "Content-Disposition",
    'attachment; filename="late_attendance_report.pdf"'
  );
  res.send(Buffer.from(pdfData));
}

/**leave Monthly Payroll Report Pdf */
async function leaveMonthlyPayrollReportPdf(req, res) {
  const tabdata = req.body;
  const cname = req.body.companyName;
  const columns = [
    { header: "S.No.", dataKey: "sno" },
    { header: "Emp. ID", dataKey: "empid" },
    { header: "Emp. Name", dataKey: "empname" },
    { header: "Leaves Approved", dataKey: "approved_leaves" },
    { header: "Loss of Pay Count", dataKey: "lopcount" },
    { header: "Absents", dataKey: "absents" },
  ];

  const pdfData = PDFGenerator(
    cname,
    "1234 Main St, Anytown",
    "Monthly Payroll Report",
    tabdata,
    columns
  );
  res.setHeader("Content-Type", "application/pdf");
  res.setHeader(
    "Content-Disposition",
    'attachment; filename="Payroll_report.pdf"'
  );
  res.send(Buffer.from(pdfData));
}

/**leave Monthly Payroll Report Pdf */
async function leavesDetailedReportPdf(req, res) {
  const tabdata = req.body;
  const cname = req.body.companyName;
  const columns = [
    { header: "S.No.", dataKey: "sno" },
    { header: "Emp. ID", dataKey: "employee_code" },
    { header: "Emp. Name", dataKey: "employee_name" },
    { header: "Leave Type", dataKey: "leavetype" },
    { header: "Designation", dataKey: "designation" },
    { header: "From", dataKey: "fromdate" },
    { header: "To", dataKey: "todate" },
    { header: "Days", dataKey: "leavecount" },
    { header: "Status", dataKey: "leavestatus" },
    { header: "Approved By", dataKey: "approvedby" },
  ];

  const pdfData = PDFGenerator(
    cname,
    "1234 Main St, Anytown",
    "Leaves Detailed Report",
    tabdata,
    columns
  );
  res.setHeader("Content-Type", "application/pdf");
  res.setHeader(
    "Content-Disposition",
    'attachment; filename="Leaves_Detailed_report.pdf"'
  );
  res.send(Buffer.from(pdfData));
}

async function getAttendanceDetailedLeaveReportPdf(req, res) {
  const tabdata = req.body;
  const cname = req.body.companyName;
  const columns = [
    { header: "S.No", dataKey: "sno" },
    { header: "Emp.Name", dataKey: "employee_name" },
    { header: "Emp.Id", dataKey: "empid" },
    { header: "Leave Type", dataKey: "leavetype" },
    { header: "Designation", dataKey: "designation" },
    { header: "From ", dataKey: "fromdate" },
    { header: "To Days", dataKey: "todate" },
    { header: "Status", dataKey: "leavestatus" },
    { header: "Approved By", dataKey: "approvedby" },
  ];

  const pdfData = PDFGenerator(
    cname,
    "1234 Main St, Anytown",
    "Leave Detailed Report",
    tabdata,
    columns
  );
  res.setHeader("Content-Type", "application/pdf");
  res.setHeader(
    "Content-Disposition",
    'attachment; filename="leave_detailed_report.pdf"'
  );
  res.send(Buffer.from(pdfData));
}

async function getESIReportPdf(req, res) {
  const tabdata = req.body;
  const cname = req.body.companyName;
  const columns = [
    { header: "S.No", dataKey: "sno" },
    { header: "ESI No.", dataKey: "ESI" },
    { header: "Emp.Name", dataKey: "Employee_Name" },
    { header: "Paid Days", dataKey: "paid_days" },
    { header: "Gross Salary", dataKey: "Gross_Salary" },
    { header: "Employee Contribution ", dataKey: "employee_esi_value" },
    { header: "Employer Contribution", dataKey: "employer_esi_value" },
    { header: "Total Contibution", dataKey: "total_contribution" },
  ];

  const pdfData = PDFGenerator(
    cname,
    "1234 Main St, Anytown",
    "ESI Report",
    tabdata,
    columns
  );
  res.setHeader("Content-Type", "application/pdf");
  res.setHeader("Content-Disposition", 'attachment; filename="esi_report.pdf"');
  res.send(Buffer.from(pdfData));
}
async function getLateAttendanceReportPdf(req, res) {
  const tabdata = req.body;
  const cname = req.body.companyName;
  const columns = [
    { header: "S.No", dataKey: "sno" },
    { header: "Emp.Id", dataKey: "empid" },
    { header: "Emp.Name", dataKey: "empname" },
    { header: "Shift", dataKey: "shiftname" },
    { header: "Date", dataKey: "attendancedate" },
    { header: "Shift InTime", dataKey: "shiftstarttime" },
    { header: "InTime", dataKey: "actual_in_time" },
    { header: "Late Hours", dataKey: "latehours" },
  ];

  const pdfData = PDFGenerator(
    cname,
    "1234 Main St, Anytown",
    "Leave Detailed Report",
    tabdata,
    columns
  );
  res.setHeader("Content-Type", "application/pdf");
  res.setHeader(
    "Content-Disposition",
    'attachment; filename="late_attendance_report.pdf"'
  );
  res.send(Buffer.from(pdfData));
}


async function getEmployeeWiseAdvanceSalaryReportAdminPDF(req, res) {
  const tabdata = req.body;
  const cname = req.body.companyName;
  const columns = [

    { header: "S.No", dataKey: "sno" },
    { header: "Emp.Id", dataKey: "empid" },
    { header: "Emp.Name", dataKey: "empname" },
    { header: "Adv. Sal. Amt", dataKey: "advamount" },
    { header: "Tenure", dataKey: "tenure" },
    { header: "EMI", dataKey: "emiamount" },
    { header: "Recovered Amt", dataKey: "recoveredamount" },
    { header: "Installments Paid", dataKey: "recoveredmonths" },
    { header: "Remaining Amt", dataKey: "amounttoberecovered" },
  ];

  const pdfData = PDFGenerator(
    cname,
    "1234 Main St, Anytown",
    "Advance Salary Report",
    tabdata,
    columns
  );
  res.setHeader("Content-Type", "application/pdf");
  res.setHeader(
    "Content-Disposition",
    'attachment; filename="advance_salary_report.pdf"'
  );
  res.send(Buffer.from(pdfData));
}

/** montly employees leave report */
async function getEmployeeUtilizedLeaveCountAdminReportPDF(req, res) {
  const tabdata = req.body;
  const cname = req.body.companyName;
  const columns = [

    { header: "S.No", dataKey: "sno" },
    { header: "Emp.Id", dataKey: "empid" },
    { header: "Emp.Name", dataKey: "empname" },
    { header: "Paid Leaves", dataKey: "approved_leaves" },
    { header: "LOP Leaves", dataKey: "lopcount" },
    { header: "Total", dataKey: "total_leaves" },
  ];

  const pdfData = PDFGenerator(
    cname,
    "1234 Main St, Anytown",
    "Monthly Leaves Report",
    tabdata,
    columns
  );
  res.setHeader("Content-Type", "application/pdf");
  res.setHeader(
    "Content-Disposition",
    'attachment; filename="monthly_employee_leaves_report.pdf"'
  );
  res.send(Buffer.from(pdfData));
}


/**get Attendance Summary Report pdf */
async function getMissedOutPunchesReportPdf(req, res) {
  const tabdata = req.body;
  const cname = req.body.companyName;
  const columns = [
    { header: "S.No", dataKey: "sno" },
    {header: "Employee ID", dataKey: "empcode" },
    { header: "Employee Name", dataKey: "empname" },
    { header: "Date", dataKey: "attendancedate" },
    { header: "CheckIn Time", dataKey: "firstlogintime" },
    { header: "Attendance Source", dataKey: "attendancesource" },
    {header: "Location", dataKey: "locationid" },

  
  ];

  const pdfData = PDFGenerator(
    cname,
    "1234 Main St, Anytown",
    "Missed Out Punch Report ",
    tabdata,
    columns
  );
  res.setHeader("Content-Type", "application/pdf");
  res.setHeader(
    "Content-Disposition",
    'attachment; filename="missed_out_punches.pdf"'
  );
  res.send(Buffer.from(pdfData));
}

/**get payable days report pdf */
async function getWorkingPayableDaysReportPdf(req, res) {
  const tabdata = req.body;
  const cname = req.body.companyName;
  const columns = [
    { header: "S.No", dataKey: "sno" },
    {header: "Employee ID", dataKey: "empid" },
    { header: "Employee Name", dataKey: "empname" },
    { header: "Department", dataKey: "department" },
    { header: "Designation", dataKey: "designation" },
    { header: "Presents", dataKey: "presents" },
    {header: "Absents", dataKey: "absents" },
    {header: "Paid Leaves", dataKey: "leaves" },
    {header: "Working Days", dataKey: "paidweekoff" },
    {header: "Payable Days", dataKey: "paiddays" },
    {header: "LOP Days", dataKey: "lopdays" },

  
  ];

  const pdfData = PDFGenerator(
    cname,
    "1234 Main St, Anytown",
    "Payable Days Report ",
    tabdata,
    columns
  );
  res.setHeader("Content-Type", "application/pdf");
  res.setHeader(
    "Content-Disposition",
    'attachment; filename="payable_days_report.pdf"'
  );
  res.send(Buffer.from(pdfData));
}

/**get payable days report pdf */
async function getCalendarPayableDaysReportPdf(req, res) {
  const tabdata = req.body;
  const cname = req.body.companyName;
  const columns = [
    { header: "S.No", dataKey: "sno" },
    {header: "Employee ID", dataKey: "empCode" },
    { header: "Employee Name", dataKey: "empName" },
    { header: "Department", dataKey: "department" },
    { header: "Designation", dataKey: "designation" },
    { header: "Presents", dataKey: "presents" },
    {header: "Absents", dataKey: "absents" },
    {header: "Paid Leaves", dataKey: "leavesCount" },
    {header: "Paid Week-off", dataKey: "weekOffs" },
    {header: "Payable Days", dataKey: "payableDays" },
    {header: "LOP Days", dataKey: "lopdays" },

  
  ];

  const pdfData = PDFGeneratorLandscape(
    cname,
    "1234 Main St, Anytown",
    "Payable Days Report ",
    tabdata,
    columns
  );
  res.setHeader("Content-Type", "application/pdf");
  res.setHeader(
    "Content-Disposition",
    'attachment; filename="payable_days_report.pdf"'
  );
  res.send(Buffer.from(pdfData));
}