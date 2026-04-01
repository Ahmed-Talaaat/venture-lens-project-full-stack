const Joi = require("joi");

exports.createMarketSchema = Joi.object({
  projectId: Joi.string().required(),
  marketSize: Joi.number().required(),
  competitors: Joi.number().required(),
  growthRate: Joi.number().required()
});