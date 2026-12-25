import FitnessProfile from "../models/FitnessProfile.js";
import { fitnessProfileSchema } from "../validators/fitness.validator.js";

// GET MY FITNESS FORM
export const getMyFitnessProfile = async (req, res) => {
  try {
    const profile = await FitnessProfile.findOne({
      user: req.user._id,
    });

    return res.status(200).json({
      success: true,
      exists: Boolean(profile),
      profile,
    });
  } catch (error) {
    console.error("Get fitness profile error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch fitness profile.",
    });
  }
};

// SUBMIT FITNESS FORM
export const submitFitnessProfile = async (req, res) => {
  try {
    const validation = fitnessProfileSchema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: "Please check your fitness form details.",
        errors: validation.error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
        })),
      });
    }

    const data = validation.data;

    if (data.birthDate >= new Date()) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid birth date.",
      });
    }

    // A submitted fitness form cannot be submitted again.
    const existingProfile = await FitnessProfile.findOne({
      user: req.user._id,
    });

    if (existingProfile) {
      return res.status(409).json({
        success: false,
        message:
          "Your fitness form has already been submitted. Please contact the gym to request changes.",
      });
    }

    const profile = await FitnessProfile.create({
      ...data,
      user: req.user._id,
      status: "submitted",
      consentAt: new Date(),
    });

    return res.status(201).json({
      success: true,
      message: "Fitness form submitted successfully.",
      profile,
    });
  } catch (error) {
    console.error("Submit fitness profile error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to submit fitness form.",
    });
  }
};
