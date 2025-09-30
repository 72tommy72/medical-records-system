import Joi from 'joi';
import mongoose from 'mongoose';

const objectId = Joi.string().custom((value, helpers) => {
    if (!mongoose.Types.ObjectId.isValid(value)) {
        return helpers.error('any.invalid');
    }
    return value;
});

export const createMedicalVisitSchema = {
    body: Joi.object({
        patient: objectId.required(),
        doctor: objectId.required(),
        complaint: Joi.string().required(),
        diagnosis: Joi.string().required(),
        notes: Joi.string().required()
    })
}

export const updateMedicalVisitSchema = {
    body: Joi.object({
        patient: objectId,
        doctor: objectId,
        complaint: Joi.string(),
        diagnosis: Joi.string(),
        notes: Joi.string()
    })
}

