const Joi = require("joi");

exports.createTaskSchema = Joi.object({
    name: Joi.string().min(3).max(50).required(),
    desc: Joi.string().min(5).max(300).required(),
});

exports.updateTaskSchema = Joi.object({
    name: Joi.string().min(3).max(50),
    desc: Joi.string().min(5).max(300),
    is_done: Joi.boolean(),
}).min(1);
