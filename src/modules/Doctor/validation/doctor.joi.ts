import Joi from 'joi';
import mongoose from 'mongoose';

const objectId = Joi.string().custom((value, helpers) => {
    if (!mongoose.Types.ObjectId.isValid(value)) {
        return helpers.error('any.invalid');
    }
    return value;
});

export const createDoctorSchema = {
    body: Joi.object({
        user: objectId.required(),
        specialization: Joi.string().required(),
        availableTimes: Joi.array().items(Joi.string()).required()
    })
}

export const updateDoctorSchema = {
    body: Joi.object({
        user: objectId,
        specialization: Joi.string(),
        availableTimes: Joi.array().items(Joi.string())
    })
}

