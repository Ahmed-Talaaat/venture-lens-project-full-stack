const PDFDocument = require("pdfkit");
const fs = require("fs");
const path = require("path");

const generatePDF = (project, market, financial, risk, iri) => {
  const doc = new PDFDocument();
  
  // التأكد من إنشاء مجلد التقارير إذا لم يكن موجوداً
  const reportsDir = path.join(process.cwd(), "reports");
  if (!fs.existsSync(reportsDir)) {
    fs.mkdirSync(reportsDir, { recursive: true });
  }

  // تنظيف اسم الملف من أي مسافات أو رموز لمنع الأخطاء
  const safeTitle = project.title.replace(/[^a-z0-9]/gi, '_').toLowerCase();
  const fileName = `reports/${safeTitle}-report.pdf`;
  
  doc.pipe(fs.createWriteStream(fileName));

  doc.fontSize(20).text(`Project Report: ${project.title}`);
  doc.moveDown();
  doc.fontSize(14).text(`Market Score: ${market.marketScore}`);
  doc.text(`Financial Score: ${financial.financialScore}`);
  doc.text(`Risk Score: ${risk.riskScore}`);
  doc.text(`IRI: ${iri.iri}`);
  doc.text(`Classification: ${iri.classification}`);
  
  doc.end();
  return fileName;
};

module.exports = { generatePDF };