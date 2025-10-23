import EmployeeModel from "../../model/Employee/Employee.model.js";
import PDFDocument from 'pdfkit';
import fs from 'fs';
import mongoose from "mongoose";

export const addNewEmployee = async empData => {
  try {
    const empDoc = new EmployeeModel({
      ...empData,
    });
    const empSavedData = await empDoc.save();
    return empSavedData?._doc;
  } catch (error) {
    throw new Error(error);
  }
};


export const getAllEmployees = async () => {
  try {
    // const employees = await EmployeeModel.find({}).sort({
    //     createdAt: -1
    // });
    const employees = await EmployeeModel.aggregate([
      {
        $lookup: {
          from: "departments",
          let: { deptId: "$department" }, // Define variable from the employee document
          pipeline: [ // 30 
            {
              $match: {
                $expr: { $eq: ["$_id", "$$deptId"] } // Match department _id
              }
            },
            {
              $lookup: { // Nested lookup for the status
                from: "projecthelps", // The collection containing status details
                localField: "status", // Field in the departments collection
                foreignField: "_id", // Field in the projecthelps collection
                as: "statusData" // Name of the new array field
              }
            },
            {
              $unwind: { // Flatten the statusData array
                path: "$statusData",
                preserveNullAndEmptyArrays: true // Keep department even if status is missing
              }
            }
          ],
          as: "departmentData",
        }
      },
      {
        $unwind: {
          path: "$departmentData",
          preserveNullAndEmptyArrays: true // Keep employee even if department is missing
        }
      },
      // Add lookup for designations ...
      {
        $lookup: {
          from: "designations", // Replace with your actual collection name for designations
          localField: "designation",
          foreignField: "_id",
          as: "designationData",
        }
      },
      {
        $unwind: {
          path: "$designationData",
          preserveNullAndEmptyArrays: true
        }
      },
      // Add lookup for skills
      {
        $lookup: {
          from: "skills", // Replace with your actual skills collection name
          localField: "skills",
          foreignField: "_id",
          as: "skillsData",
        }
      },


      // Add lookup for status ...
      {
        $lookup: {
          from: "projecthelps", // Replace with your actual collection name for designations
          localField: "status",
          foreignField: "_id",
          as: "empStatus",
        }
      },
      {
        $unwind: {
          path: "$empStatus",
          preserveNullAndEmptyArrays: true
        }
      },

      {
        $sort: {
          createdAt: -1
        }
      }
    ]);
    return employees;
  } catch (error) {
    throw new Error(error);
  }
};

export const getEmployeeById = async empId => {
  try {
    // const employee = await EmployeeModel.findById(empId);
    const employee = await EmployeeModel.aggregate([
      {
        $match: {
          _id: new mongoose.Types.ObjectId(empId),
        }
      },
      {
        $lookup: {
          from: "departments",
          let: { deptId: "$department" }, // Define variable from the employee document
          pipeline: [
            {
              $match: {
                $expr: { $eq: ["$_id", "$$deptId"] } // Match department _id
              }
            },
            {
              $lookup: { // Nested lookup for the status
                from: "projecthelps", // The collection containing status details
                localField: "status", // Field in the departments collection
                foreignField: "_id", // Field in the projecthelps collection
                as: "statusData" // Name of the new array field
              }
            },
            {
              $unwind: { // Flatten the statusData array
                path: "$statusData",
                preserveNullAndEmptyArrays: true // Keep department even if status is missing
              }
            }
          ],
          as: "departmentData",
        }
      },
      {
        $unwind: {
          path: "$departmentData",
          preserveNullAndEmptyArrays: true // Keep employee even if department is missing
        }
      },
      {
        $sort: {
          createdAt: -1
        }
      }
    ]);
    return employee?.[0];
  } catch (error) {
    throw new Error(error);
  }
};

export const updateEmpById = async (empId, empData) => {
  try {
    const updatedEmpData = await EmployeeModel.findByIdAndUpdate(empId, {
      ...empData,
      designation: new mongoose.Types.ObjectId(empData?.designation),
      department: new mongoose.Types.ObjectId(empData?.department),
      skills: empData?.skills?.map(empSkillItem => new mongoose.Types.ObjectId(empSkillItem)),
      status: new mongoose.Types.ObjectId(empData?.status),
    }, {
      new: true,
    }, {
      upsert: true,
    });
    return updatedEmpData?._doc;
  } catch (error) {
    throw new Error(error);
  }
};

export const deleteEmpById = async empId => {
  try {
    const employee = await EmployeeModel.findByIdAndDelete(empId);
    return employee?._doc;
  } catch (error) {
    throw new Error(error);
  }
};


export const generateEmployeePDF = (employees = []) => {
  return new Promise((resolve, reject) => {
    try {
      const doc = new PDFDocument({ size: 'A4', margin: 40, bufferPages: true });
      const buffers = [];
      doc.on('data', chunk => buffers.push(chunk));
      doc.on('end', () => resolve(Buffer.concat(buffers)));

      // Layout constants
      const MARGIN = 40;
      const FOOTER_HEIGHT = 40;
      const TABLE_LEFT = MARGIN;
      const ROW_HEIGHT = 18;
      const TABLE_HEADER_HEIGHT = 25;
      const COL_WIDTHS = [30, 80, 120, 90, 80, 65, 50]; // sums to 515 (fits 595-80 = 515)
      const TABLE_WIDTH = COL_WIDTHS.reduce((a, b) => a + b, 0);
      const HEADERS = ['Sr.No', 'Employee Name', 'Email', 'Designation', 'Department', 'Join Date', 'Status'];

      // Helpers
      const bottomLimit = () => doc.page.height - MARGIN - FOOTER_HEIGHT;

      const truncate = (text, maxChars) => {
        if (text == null) return 'N/A';
        const s = String(text);
        if (s.length <= maxChars) return s;
        return s.slice(0, Math.max(0, maxChars - 1)) + '…';
      };

      const getStatusColor = (status) => {
        const s = String(status || '').toLowerCase();
        if (s.includes('active')) return '#27ae60';
        if (s.includes('inactive') || s.includes('terminated')) return '#e74c3c';
        if (s.includes('leave') || s.includes('pending')) return '#f39c12';
        return '#2c3e50';
      };

      const formatJoinDate = (value) => {
        if (!value) return '—';
        const d = new Date(value.$date || value);
        if (isNaN(d)) return '—';
        return d.toLocaleDateString('en-US', { day: '2-digit', month: '2-digit', year: 'numeric' });
      };

      // Header band (first page)
      const drawTopHeader = () => {
        doc.save();
        doc.rect(0, 0, doc.page.width, 80).fill('#2c3e50');
        doc.fillColor('#ffffff')
          .font('Helvetica-Bold').fontSize(24)
          .text('EMPLOYEE DIRECTORY', 40, 30, { align: 'center' })
          .fontSize(10)
          .text('Official Employee List', 40, 60, { align: 'center' });
        doc.restore();
      };

      // Summary block (first page)
      const drawSummary = () => {
        doc.fillColor('#34495e').font('Helvetica-Bold').fontSize(12).text('Report Summary', MARGIN, 100);
        const baseY = doc.y + 2;
        const generatedOn = new Date().toLocaleDateString('en-US', {
          year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit'
        });
        doc.fillColor('#7f8c8d').font('Helvetica').fontSize(9);
        doc.text(`Total Employees: ${employees.length}`, MARGIN, baseY);
        doc.text(`Generated on: ${generatedOn}`, MARGIN + 210, baseY);
        doc.moveDown(1.5);
        return doc.y;
      };

      const drawTableHeader = (y) => {
        doc.save();
        doc.rect(TABLE_LEFT, y, TABLE_WIDTH, TABLE_HEADER_HEIGHT).fill('#3498db');
        doc.fillColor('#ffffff').font('Helvetica-Bold').fontSize(8);
        let x = TABLE_LEFT;
        HEADERS.forEach((h, i) => {
          const align = i === 0 ? 'center' : 'left';
          doc.text(h, x + 4, y + 9, { width: COL_WIDTHS[i] - 8, align, lineBreak: false });
          x += COL_WIDTHS[i];
        });
        doc.restore();
        return y + TABLE_HEADER_HEIGHT + 5; // next row start
      };

      const drawRow = (y, rowIndex, rowValues) => {
        // Background
        doc.save();
        doc.rect(TABLE_LEFT, y, TABLE_WIDTH, ROW_HEIGHT).fill(rowIndex % 2 === 0 ? '#f8f9fa' : '#ffffff');
        doc.restore();

        // Border
        doc.save();
        doc.strokeColor('#e9ecef').lineWidth(0.5)
          .rect(TABLE_LEFT, y, TABLE_WIDTH, ROW_HEIGHT).stroke();
        doc.restore();

        // Text in single line
        const baseFontSize = 8;
        const textY = y + (ROW_HEIGHT - baseFontSize) / 2;

        let x = TABLE_LEFT;
        rowValues.forEach((value, i) => {
          const align = i === 0 ? 'center' : 'left';
          const width = COL_WIDTHS[i] - 8;

          if (i === 6) {
            // status column
            doc.fillColor(getStatusColor(value)).font('Helvetica-Bold').fontSize(7);
          } else {
            doc.fillColor('#2c3e50').font('Helvetica').fontSize(baseFontSize);
          }

          doc.text(value, x + 4, textY, { width, align, lineBreak: false });
          x += COL_WIDTHS[i];
        });
      };

      const drawFooter = (pageNumber, totalPages) => {
        doc.fillColor('#7f8c8d').fontSize(8)
          .text(`Page ${pageNumber} of ${totalPages}`, 40, doc.page.height - 30, {
            align: 'center', width: doc.page.width - 80
          })
          .text('Confidential Employee Data - For Internal Use Only', 40, doc.page.height - 15, {
            align: 'center', width: doc.page.width - 80
          });
      };

      // Start first page
      drawTopHeader();
      let cursorY = drawSummary();
      cursorY = drawTableHeader(cursorY);

      const newPage = () => {
        doc.addPage();
        // If you want the big title bar on every page, uncomment next line:
        // drawTopHeader();
        cursorY = drawTableHeader(50);
      };

      // Render rows
      employees.forEach((employee, idx) => {
        // Prepare data for row (truncate to keep everything on one line)
        const rowValues = [
          String(idx + 1),
          truncate(employee.empName, 22),
          truncate(employee.emailId, 30),
          truncate(employee.designation, 20),
          truncate(employee?.departmentData?.deptName || 'N/A', 18),
          formatJoinDate(employee.joiningDate),
          // status might be nested inside departmentData.statusData
          (employee?.departmentData?.statusData?.data ||
            employee?.statusData?.data ||
            employee?.status ||
            'Active')
        ];

        // Pagination check
        if (cursorY + ROW_HEIGHT > bottomLimit()) {
          newPage();
        }

        drawRow(cursorY, idx, rowValues);
        cursorY += ROW_HEIGHT;
      });

      // Add footers to all pages with correct total page count
      const range = doc.bufferedPageRange(); // { start, count }
      for (let i = 0; i < range.count; i++) {
        doc.switchToPage(range.start + i);
        drawFooter(i + 1, range.count);
      }

      doc.end();
    } catch (err) {
      reject(err);
    }
  });
};