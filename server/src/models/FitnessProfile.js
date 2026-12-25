import mongoose from "mongoose";

const fitnessProfileSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    birthDate: {
      type: Date,
      required: true,
    },

    weight: {
      type: Number,
      required: true,
      min: 1,
    },

    height: {
      type: Number,
      required: true,
      min: 1,
    },

    waist: {
      type: Number,
      default: null,
    },

    fitnessGoal: {
      type: String,
      required: true,
      enum: [
        "Weight Loss",
        "Muscle Building",
        "Strength",
        "General Fitness",
        "Endurance",
        "Other",
      ],
    },

    fitnessLevel: {
      type: String,
      required: true,
      enum: ["Beginner", "Intermediate", "Advanced"],
    },

    dietDescription: {
      type: String,
      trim: true,
      maxlength: 2000,
      default: "",
    },

    exerciseRoutine: {
      type: String,
      trim: true,
      maxlength: 2000,
      default: "",
    },

    medications: {
      type: String,
      trim: true,
      maxlength: 2000,
      default: "",
    },

    parQ: {
      heartCondition: { type: String, default: "" },
      chestPainDuringActivity: { type: Boolean, default: null },
      chestPainAtRest: { type: Boolean, default: null },
      dizzinessOrLossOfConsciousness: { type: Boolean, default: null },
      boneOrJointProblem: { type: Boolean, default: null },
      bloodPressureMedication: { type: Boolean, default: null },
      otherReasonToAvoidActivity: { type: String, default: "" },
    },

    additionalInformation: {
      smoking: { type: Boolean, default: null },
      alcohol: { type: Boolean, default: null },
      medicineDetails: { type: String, default: "" },
      recentSurgery: { type: String, default: "" },
      existingInjuries: { type: String, default: "" },
    },

    consentGiven: {
      type: Boolean,
      required: true,
      validate: {
        validator: (value) => value === true,
        message: "Member consent is required.",
      },
    },

    consentAt: {
      type: Date,
      required: true,
    },

    status: {
      type: String,
      enum: ["draft", "submitted"],
      default: "draft",
    },
  },
  {
    timestamps: true,
  },
);

const FitnessProfile = mongoose.model("FitnessProfile", fitnessProfileSchema);

export default FitnessProfile;
