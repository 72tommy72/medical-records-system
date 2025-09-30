import Joi from 'joi';
import mongoose from 'mongoose';

const objectId = Joi.string().custom((value, helpers) => {
    if (!mongoose.Types.ObjectId.isValid(value)) {
        return helpers.error('any.invalid');
    }
    return value;
});

export const createMedicalFileSchema = {
    body: Joi.object({
        patient: objectId.required(),
        visit: objectId.required(),
        fileUrl: Joi.string().uri().required(),
        fileType: Joi.string().required()
    })
}

export const updateMedicalFileSchema = {
    body: Joi.object({
        patient: objectId,
        visit: objectId,
        fileUrl: Joi.string().uri(),
        fileType: Joi.string()
    })
}
