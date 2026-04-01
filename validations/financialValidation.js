const Joi = require("joi");

exports.createFinancialSchema = Joi.object({
  projectId: Joi.string().required(),
  initialInvestment: Joi.number().required(),
  expectedRevenue: Joi.number().required(),
  breakEvenPoint: Joi.number().required()
});