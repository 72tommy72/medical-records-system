import Joi from 'joi';
import mongoose from 'mongoose';

const objectId = Joi.string().custom((value, helpers) => {
    if (!mongoose.Types.ObjectId.isValid(value)) {
        return helpers.error('any.invalid');
    }
    return value;
});

export const createPatientSchema = {
    body: Joi.object({
        user: objectId.required(),
        bloodType: Joi.string().optional(),
        chronicDiseases: Joi.array().items(Joi.string()).optional(),
        allergies: Joi.array().items(Joi.string()).optional()
    })
}
export const updatePatientSchema = {
    body: Joi.object({
        user: objectId.optional(),
        bloodType: Joi.string().optional(),
        chronicDiseases: Joi.array().items(Joi.string()).optional(),
        allergies: Joi.array().items(Joi.string()).optional()
    })
}