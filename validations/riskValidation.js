const Joi = require("joi");

exports.createRiskSchema = Joi.object({
  projectId: Joi.string().required(),
  marketRisk: Joi.number().required(),
  financialRisk: Joi.number().required(),
  operationalRisk: Joi.number().required()
});