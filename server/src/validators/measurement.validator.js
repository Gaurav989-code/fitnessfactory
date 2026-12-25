import { z } from "zod";

const optionalNumber = (min = 0, max = 1000) =>
  z.number().min(min).max(max).nullable().optional();

export const measurementSchema = z
  .object({
    measurementDate: z.coerce.date().optional(),

    notes: z.string().max(1000).optional(),

    height: z
      .object({
        value: z.number().positive().max(300),
        unit: z.enum(["cm", "ft-in"]).default("cm"),
      })
      .strict()
      .optional(),

    weight: z
      .object({
        value: z.number().positive().max(500),
        unit: z.enum(["kg", "lbs"]).default("kg"),
      })
      .strict()
      .optional(),

    heartRate: optionalNumber(1, 300),
    bodyFat: optionalNumber(0, 100),

    bloodPressure: z
      .object({
        systolic: optionalNumber(1, 300),
        diastolic: optionalNumber(1, 200),
      })
      .strict()
      .optional(),

    bmi: optionalNumber(0, 100),
    bmr: optionalNumber(0, 10000),
    visceralFat: optionalNumber(0, 100),
    subcutaneousFat: optionalNumber(0, 100),
    bodyMetabolicAge: optionalNumber(0, 150),
    muscleMass: optionalNumber(0, 300),

    measurementUnit: z.enum(["cm", "inches"]).default("cm"),

    bodyMeasurements: z
      .object({
        neck: optionalNumber(),
        shoulder: optionalNumber(),
        bust: optionalNumber(),
        chest: optionalNumber(),
        upperArm: optionalNumber(),
        forearm: optionalNumber(),
        wrist: optionalNumber(),
        upperAbdomen: optionalNumber(),
        lowerAbdomen: optionalNumber(),
        waist: optionalNumber(),
        midway: optionalNumber(),
        hips: optionalNumber(),
        thigh: optionalNumber(),
        calf: optionalNumber(),
        ankle: optionalNumber(),
      })
      .strict()
      .optional(),
  })
  .strict();

export const updateMeasurementSchema = measurementSchema.partial();
