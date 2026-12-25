import { z } from "zod";

const optionalNumber = (max) =>
  z.number().positive().max(max).nullable().optional();

const booleanOrNull = z.boolean().nullable().optional();

export const fitnessProfileSchema = z
  .object({
    birthDate: z.coerce.date().nullable().optional(),

    weight: optionalNumber(500),
    height: optionalNumber(300),
    waist: optionalNumber(300),

    fitnessGoal: z
      .enum([
        "Weight Loss",
        "Muscle Building",
        "Strength",
        "General Fitness",
        "Endurance",
        "Other",
      ])
      .nullable()
      .optional(),

    fitnessLevel: z
      .enum(["Beginner", "Intermediate", "Advanced"])
      .nullable()
      .optional(),

    dietDescription: z.string().max(2000).optional().default(""),
    exerciseRoutine: z.string().max(2000).optional().default(""),
    medications: z.string().max(2000).optional().default(""),

    parQ: z
      .object({
        heartCondition: z.string().max(1000).optional().default(""),
        chestPainDuringActivity: booleanOrNull,
        chestPainAtRest: booleanOrNull,
        dizzinessOrLossOfConsciousness: booleanOrNull,
        boneOrJointProblem: booleanOrNull,
        bloodPressureMedication: booleanOrNull,
        otherReasonToAvoidActivity: z.string().max(1000).optional().default(""),
      })
      .strict()
      .optional(),

    additionalInformation: z
      .object({
        smoking: booleanOrNull,
        alcohol: booleanOrNull,
        medicineDetails: z.string().max(1000).optional().default(""),
        recentSurgery: z.string().max(1000).optional().default(""),
        existingInjuries: z.string().max(1000).optional().default(""),
      })
      .strict()
      .optional(),

    // Explicit consent remains necessary before submitting health information.
    consentGiven: z.literal(true),
  })
  .strict();
