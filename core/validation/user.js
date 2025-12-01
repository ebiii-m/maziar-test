const Joi = require("joi");

exports.createUserValidator = Joi.object({
    name: Joi.string().min(3).required(),
    roles: Joi.string().valid("admin", "owner", "user"),
    password: Joi.string().min(6).required(),
    token: Joi.string().required()
});

exports.loginValidator = Joi.object({
    name: Joi.string().required(),
    password: Joi.string().required()
});
