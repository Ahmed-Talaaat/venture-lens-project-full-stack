const swaggerJsDoc = require("swagger-jsdoc");
//swagger-jsdoc → يحول التعليقات في الـ routes لـ JSON مطابق لمواصفات OpenAPI
const swaggerUi = require("swagger-ui-express");
//swagger-ui-express → ينشئ واجهة UI تقدر تدخل من خلالها على الـ API وتجربها

const options = {
  definition: {
    //معيار حديث للـ API documentation
    openapi: "3.0.0",
    info: { title: "Venture Lens API", version: "1.0.0" }
  },
  apis: ["./routes/*.js"]
  //apis → هنا بيقرأ كل ملفات الـ routes علشان يطلع Documentation
};

const specs = swaggerJsDoc(options);

module.exports = (app) => {
  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(specs));
};