import { Link, useParams } from "react-router-dom";
import {
  FaArrowLeft,
  FaUser,
  FaEnvelope,
  FaPhone,
  FaCalendarAlt,
  FaWeight,
  FaRulerVertical,
  FaBullseye,
  FaDumbbell,
  FaHeartbeat,
} from "react-icons/fa";

import { useGetAdminMemberDetailsQuery } from "../../features/admin/adminApi";

const InfoCard = ({ label, value, icon: Icon }) => (
  <div className="rounded-xl border border-white/10 bg-[#151515] p-5">
    <div className="mb-3 flex items-center gap-2 text-white/40">
      <Icon />
      <span className="text-xs uppercase tracking-wider">{label}</span>
    </div>
    <p className="break-words text-lg font-semibold text-white">
      {value || "--"}
    </p>
  </div>
);

const Section = ({ title, children }) => (
  <section className="mt-8">
    <h2 className="mb-4 text-lg font-bold">{title}</h2>
    <div className="rounded-2xl border border-white/10 bg-[#151515] p-5 sm:p-6">
      {children}
    </div>
  </section>
);

const DetailRow = ({ label, value }) => (
  <div className="flex flex-col gap-1 border-b border-white/5 py-3 last:border-0 sm:flex-row sm:items-center sm:justify-between">
    <span className="text-sm text-white/45">{label}</span>
    <span className="break-words text-sm font-medium text-white">
      {value ?? "--"}
    </span>
  </div>
);

export default function MemberDetails() {
  const { id } = useParams();

  const { data, isLoading, isError } = useGetAdminMemberDetailsQuery(id);

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#080808] text-white/50">
        Loading member details...
      </div>
    );
  }

  if (isError || !data?.member) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#080808] px-5 text-center text-white">
        <h2 className="text-2xl font-bold">Member not found</h2>
        <p className="mt-2 text-sm text-white/40">
          Unable to load this member's information.
        </p>
        <Link
          to="/admin/members"
          className="mt-6 rounded-full bg-[#FF8A00] px-6 py-3 font-semibold text-black"
        >
          Back to Members
        </Link>
      </div>
    );
  }

  const member = data.member;
  const profile = data.fitnessProfile;
  const measurements = data.measurements ?? [];
  const progress = data.progressSummary ?? {};

  const statusClass = {
    approved: "bg-green-500/10 text-green-400",
    pending: "bg-orange-500/10 text-orange-400",
    rejected: "bg-red-500/10 text-red-400",
  };

  return (
    <div className="min-h-screen bg-[#080808] px-4 py-7 text-white sm:px-6 lg:px-10 lg:py-10">
      {/* Header */}
      <header className="mb-8">
        <Link
          to="/admin/members"
          className="mb-6 inline-flex items-center gap-2 text-sm text-white/50 hover:text-[#FF8A00]"
        >
          <FaArrowLeft />
          Back to Members
        </Link>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FF8A00]/10 text-2xl font-bold text-[#FF8A00]">
              {member.fullName?.charAt(0)?.toUpperCase() || "M"}
            </div>

            <div>
              <p className="text-xs uppercase tracking-widest text-white/40">
                Member profile
              </p>
              <h1 className="mt-1 text-2xl font-bold sm:text-3xl">
                {member.fullName}
              </h1>
              <p className="mt-1 text-sm text-white/40">
                Member account details
              </p>
            </div>
          </div>

          <span
            className={`rounded-full px-4 py-2 text-xs font-semibold capitalize ${
              statusClass[member.accountStatus] || "bg-white/10 text-white"
            }`}
          >
            {member.accountStatus}
          </span>
        </div>
      </header>

      {/* Account details */}
      <section>
        <h2 className="mb-4 text-lg font-bold">Account Information</h2>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <InfoCard label="Full Name" value={member.fullName} icon={FaUser} />
          <InfoCard label="Email" value={member.email} icon={FaEnvelope} />
          <InfoCard label="Mobile" value={member.phone} icon={FaPhone} />
          <InfoCard
            label="Registered On"
            value={
              member.createdAt
                ? new Date(member.createdAt).toLocaleDateString("en-IN")
                : "--"
            }
            icon={FaCalendarAlt}
          />
        </div>
      </section>

      {/* Fitness profile */}
      <Section title="Fitness Profile">
        {!profile ? (
          <p className="text-sm text-white/40">
            This member has not submitted a fitness profile yet.
          </p>
        ) : (
          <div className="grid gap-x-10 md:grid-cols-2">
            <DetailRow
              label="Date of Birth"
              value={
                profile.birthDate
                  ? new Date(profile.birthDate).toLocaleDateString("en-IN")
                  : "--"
              }
            />
            <DetailRow label="Weight" value={`${profile.weight ?? "--"} kg`} />
            <DetailRow label="Height" value={`${profile.height ?? "--"} cm`} />
            <DetailRow
              label="Waist"
              value={profile.waist != null ? `${profile.waist} cm` : "--"}
            />
            <DetailRow label="Fitness Goal" value={profile.fitnessGoal} />
            <DetailRow label="Fitness Level" value={profile.fitnessLevel} />
            <DetailRow
              label="Diet Description"
              value={profile.dietDescription}
            />
            <DetailRow
              label="Exercise Routine"
              value={profile.exerciseRoutine}
            />
            <DetailRow label="Medications" value={profile.medications} />
            <DetailRow label="Profile Status" value={profile.status} />
          </div>
        )}
      </Section>

      {/* PAR-Q */}
      {profile?.parQ && (
        <Section title="PAR-Q Questionnaire">
          <div className="grid gap-x-10 md:grid-cols-2">
            <DetailRow
              label="Heart Condition"
              value={profile.parQ.heartCondition}
            />
            <DetailRow
              label="Chest Pain During Activity"
              value={
                profile.parQ.chestPainDuringActivity == null
                  ? "--"
                  : profile.parQ.chestPainDuringActivity
                    ? "Yes"
                    : "No"
              }
            />
            <DetailRow
              label="Chest Pain at Rest"
              value={
                profile.parQ.chestPainAtRest == null
                  ? "--"
                  : profile.parQ.chestPainAtRest
                    ? "Yes"
                    : "No"
              }
            />
            <DetailRow
              label="Dizziness or Loss of Consciousness"
              value={
                profile.parQ.dizzinessOrLossOfConsciousness == null
                  ? "--"
                  : profile.parQ.dizzinessOrLossOfConsciousness
                    ? "Yes"
                    : "No"
              }
            />
            <DetailRow
              label="Bone or Joint Problem"
              value={
                profile.parQ.boneOrJointProblem == null
                  ? "--"
                  : profile.parQ.boneOrJointProblem
                    ? "Yes"
                    : "No"
              }
            />
            <DetailRow
              label="Blood Pressure Medication"
              value={
                profile.parQ.bloodPressureMedication == null
                  ? "--"
                  : profile.parQ.bloodPressureMedication
                    ? "Yes"
                    : "No"
              }
            />
            <DetailRow
              label="Other Reason to Avoid Activity"
              value={profile.parQ.otherReasonToAvoidActivity}
            />
          </div>
        </Section>
      )}

      {/* Additional information */}
      {profile?.additionalInformation && (
        <Section title="Additional Information">
          <div className="grid gap-x-10 md:grid-cols-2">
            <DetailRow
              label="Smoking"
              value={
                profile.additionalInformation.smoking == null
                  ? "--"
                  : profile.additionalInformation.smoking
                    ? "Yes"
                    : "No"
              }
            />
            <DetailRow
              label="Alcohol"
              value={
                profile.additionalInformation.alcohol == null
                  ? "--"
                  : profile.additionalInformation.alcohol
                    ? "Yes"
                    : "No"
              }
            />
            <DetailRow
              label="Medicine Details"
              value={profile.additionalInformation.medicineDetails}
            />
            <DetailRow
              label="Recent Surgery"
              value={profile.additionalInformation.recentSurgery}
            />
            <DetailRow
              label="Existing Injuries"
              value={profile.additionalInformation.existingInjuries}
            />
          </div>
        </Section>
      )}

      {/* Progress summary */}
      <Section title="Progress Summary">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <InfoCard
            label="First Recorded Weight"
            value={
              progress.firstWeight != null ? `${progress.firstWeight} kg` : "--"
            }
            icon={FaWeight}
          />
          <InfoCard
            label="Latest Recorded Weight"
            value={
              progress.latestWeight != null
                ? `${progress.latestWeight} kg`
                : "--"
            }
            icon={FaWeight}
          />
          <InfoCard
            label="Weight Change"
            value={
              progress.weightChange != null
                ? `${progress.weightChange} kg`
                : "--"
            }
            icon={FaHeartbeat}
          />
        </div>
      </Section>

      {/* Measurements */}
      <Section title="Measurement History">
        {measurements.length === 0 ? (
          <p className="text-sm text-white/40">
            No measurement records available.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[650px] text-left text-sm">
              <thead className="border-b border-white/10 text-xs uppercase text-white/40">
                <tr>
                  <th className="py-4 pr-4">Date</th>
                  <th className="py-4 pr-4">Weight</th>
                  <th className="py-4 pr-4">Height</th>
                  <th className="py-4 pr-4">BMI</th>
                  <th className="py-4 pr-4">Body Fat</th>
                </tr>
              </thead>

              <tbody>
                {measurements.map((item) => (
                  <tr key={item._id} className="border-b border-white/5">
                    <td className="py-4 pr-4">
                      {item.measurementDate
                        ? new Date(item.measurementDate).toLocaleDateString(
                            "en-IN",
                          )
                        : "--"}
                    </td>
                    <td className="py-4 pr-4">
                      {item.weight?.value != null
                        ? `${item.weight.value} ${item.weight.unit}`
                        : "--"}
                    </td>
                    <td className="py-4 pr-4">
                      {item.height?.value != null
                        ? `${item.height.value} ${item.height.unit}`
                        : "--"}
                    </td>
                    <td className="py-4 pr-4">{item.bmi ?? "--"}</td>
                    <td className="py-4 pr-4">
                      {item.bodyFat != null ? `${item.bodyFat}%` : "--"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Section>
    </div>
  );
}
