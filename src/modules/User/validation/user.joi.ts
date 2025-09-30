import Joi from 'joi';

export const createUserSchema = {
    body: Joi.object({
        name: Joi.string().required(),
        email: Joi.string().email().required(),
        password: Joi.string().required(),
        role: Joi.string().valid('admin', 'doctor', 'patient').required(),
        gender: Joi.string().required(),
        dateOfBirth: Joi.date().required(),
        phone: Joi.string().required(),
        specialization: Joi.string().optional(),
        isActive: Joi.boolean().required(),
    })
}

export const updateUserSchema =
{
    body: Joi.object({
        name: Joi.string().optional(),
        email: Joi.string().email().optional(),
        password: Joi.string().optional(),
        role: Joi.string().valid('admin', 'doctor', 'patient').optional(),
        gender: Joi.string().optional(),
        dateOfBirth: Joi.date().optional(),
        phone: Joi.string().optional(),
        specialization: Joi.string().optional(),
        isActive: Joi.boolean().optional(),
    })

}
export const updateUserPasswordSchema = {
    body: Joi.object({
        currentPassword: Joi.string().required().min(6),
        newPassword: Joi.string().required().min(6),
        confirmPassword: Joi.string().valid(Joi.ref('newPassword')).required()
            .messages({
                'any.only': 'Passwords do not match',
            }),
    }),
};