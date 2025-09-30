import Joi from 'joi';
import mongoose from 'mongoose';

export const createAppointmentSchema = {
    body: Joi.object({
        patient: Joi.string().custom((value, helpers) => {
            if (!mongoose.Types.ObjectId.isValid(value)) {
                return helpers.error('any.invalid');
            }
            return value;
        }).required(),

        doctor: Joi.string().custom((value, helpers) => {
            if (!mongoose.Types.ObjectId.isValid(value)) {
                return helpers.error('any.invalid');
            }
            return value;
        }).required(),

        date: Joi.date().greater('now').required(),

        status: Joi.string().valid('scheduled', 'completed', 'cancelled').default('scheduled')
    })
}

export const updateAppointmentSchema = {
    body: Joi.object({
        patient: Joi.string().custom((value, helpers) => {
            if (!mongoose.Types.ObjectId.isValid(value)) {
                return helpers.error('any.invalid');
            }
            return value;
        }),

        doctor: Joi.string().custom((value, helpers) => {
            if (!mongoose.Types.ObjectId.isValid(value)) {
                return helpers.error('any.invalid');
            }
            return value;
        }),

        date: Joi.date(),

        status: Joi.string().valid('scheduled', 'completed', 'cancelled')
    })
}