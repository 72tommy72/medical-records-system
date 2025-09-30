import Joi from 'joi';
import mongoose from 'mongoose';

const objectId = Joi.string().custom((value, helpers) => {
    if (!mongoose.Types.ObjectId.isValid(value)) {
        return helpers.error('any.invalid');
    }
    return value;
});

export const createPrescriptionSchema = {
    body: Joi.object({
        visit: objectId.required(),
        medicationName: Joi.string().required(),
        dosage: Joi.string().required(),
        duration: Joi.string().required()
    })
}
export const updatePrescriptionSchema = {
    body: Joi.object({
        visit: objectId.optional(),
        medicationName: Joi.string().optional(),
        dosage: Joi.string().optional(),
        duration: Joi.string().optional()
    })
}
