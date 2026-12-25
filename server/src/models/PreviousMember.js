
import mongoose from "mongoose";

const previousMemberSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

const PreviousMember = mongoose.model(
  "PreviousMember",
  previousMemberSchema
);

export default PreviousMember;
