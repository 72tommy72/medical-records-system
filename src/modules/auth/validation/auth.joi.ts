// Joi Schema
import Joi from 'joi';

export const registerSchema = {
    body: Joi.object({
        name: Joi.string().required(),
        email: Joi.string().email().required(),
        password: Joi.string().min(6).required(),
        role: Joi.string().valid('admin', 'doctor', 'patient').default('patient'),
        gender: Joi.string().optional(),
        phone: Joi.string().optional(),
        dateOfBirth: Joi.date().optional(),
    })
}
export const loginSchema = {
    body: Joi.object({
        email: Joi.string().email().required(),
        password: Joi.string().required(),
    })
}
export const sendForgetPasswordSchema = {
    body: Joi.object({
        email: Joi.string().email().required(),
    })
}
export const resetPasswordSchema = {
    body: Joi.object({
        email: Joi.string().email().required(),
        code: Joi.string().length(6).required(),
        password: Joi.string().min(6).required(),
    }),
}
export const updatePasswordSchema = {
    body: Joi.object({
        currentPassword: Joi.string().min(6).required(),
        newPassword: Joi.string().min(6).required(),
    })
}
export const getAccountSchema = {
    body: Joi.object({
        email: Joi.string().email().optional(),
    })
}
