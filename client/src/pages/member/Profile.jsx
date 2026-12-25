import { motion } from "framer-motion";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaCalendarAlt,
  FaBullseye,
  FaDumbbell,
  FaWeight,
  FaRulerVertical,
  FaHeartbeat,
  FaUtensils,
  FaCheckCircle,
  FaClock,
  FaShieldAlt,
} from "react-icons/fa";
import { useSelector } from "react-redux";
import { useGetMyFitnessProfileQuery } from "../../features/profile/profileApi";

const InfoCard = ({ icon: Icon, label, value }) => (
  <div className="rounded-2xl border border-white/10 bg-[#171717] p-4">
    <div className="mb-3 flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FF8A00]/10 text-[#FF8A00]">
        <Icon />
      </div>
      <p className="text-sm text-gray-400">{label}</p>
    </div>
    <p className="break-words text-base font-semibold text-white">
      {value || "Not provided"}
    </p>
  </div>
);

const SectionTitle = ({ children }) => (
  <h2 className="mb-5 text-xl font-bold text-white">{children}</h2>
);

const formatDate = (date) => {
  if (!date) return "Not provided";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "Not provided";

  return parsedDate.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
};

const Answer = ({ label, value }) => (
  <div className="flex items-start justify-between gap-4 border-b border-white/5 py-3 last:border-0">
    <span className="text-sm text-gray-400">{label}</span>
    <span className="text-right text-sm font-medium text-white">
      {value === true
        ? "Yes"
        : value === false
          ? "No"
          : value || "Not provided"}
    </span>
  </div>
);

const Profile = () => {
  const user = useSelector((state) => state.auth?.user);

  const { data, isLoading, isError, refetch } = useGetMyFitnessProfileQuery();

  const profile = data?.profile;
  const parQ = profile?.parQ || {};
  const additional = profile?.additionalInformation || {};

  return (
    <div className="min-h-screen space-y-8 bg-[#080808] p-4 text-white sm:p-6 lg:p-8">
      {/* Header */}
      <div>
        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.25em] text-[#00C8FF]">
          Member Account
        </p>

        <h1 className="text-3xl font-black sm:text-4xl">
          My <span className="text-[#FF8A00]">Profile</span>
        </h1>

        <p className="mt-2 text-sm text-gray-400">
          View your account information and fitness profile.
        </p>
      </div>

      {/* Account card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#202020] to-[#111111] p-6 sm:p-8"
      >
        <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#FF8A00]/10 blur-3xl" />

        <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-[#FF8A00] text-3xl text-black">
            <FaUser />
          </div>

          <div className="min-w-0">
            <h2 className="break-words text-2xl font-bold">
              {user?.fullName || "Member"}
            </h2>

            <p className="mt-1 text-sm text-gray-400">
              Fitness Factory Gym Member
            </p>

            <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-green-500/20 bg-green-500/10 px-3 py-1 text-xs font-semibold text-green-400">
              <FaCheckCircle />
              {user?.accountStatus || "Active"}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Account information */}
      <section>
        <SectionTitle>Account Information</SectionTitle>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <InfoCard icon={FaUser} label="Full Name" value={user?.fullName} />

          <InfoCard
            icon={FaEnvelope}
            label="Email Address"
            value={user?.email}
          />

          <InfoCard icon={FaPhone} label="Mobile Number" value={user?.phone} />

          <InfoCard
            icon={FaCalendarAlt}
            label="Account Created"
            value={formatDate(user?.createdAt)}
          />

          <InfoCard
            icon={FaShieldAlt}
            label="Account Role"
            value={user?.role}
          />
        </div>
      </section>

      {/* Fitness information */}
      <section>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <SectionTitle>Fitness Information</SectionTitle>

          {profile?.status && (
            <span className="rounded-full border border-[#00C8FF]/20 bg-[#00C8FF]/10 px-3 py-1 text-xs font-semibold text-[#00C8FF]">
              {profile.status === "submitted" ? "Submitted" : "Draft"}
            </span>
          )}
        </div>

        {isLoading ? (
          <div className="rounded-2xl border border-white/10 bg-[#171717] p-8 text-center text-gray-400">
            Loading fitness information...
          </div>
        ) : isError ? (
          <div className="rounded-2xl border border-red-500/20 bg-[#171717] p-8 text-center">
            <p className="text-red-400">
              Unable to load your fitness information.
            </p>
            <button
              onClick={refetch}
              className="mt-4 rounded-full bg-[#FF8A00] px-5 py-2 text-sm font-bold text-black"
            >
              Try Again
            </button>
          </div>
        ) : !data?.exists || !profile ? (
          <div className="rounded-2xl border border-white/10 bg-[#171717] p-8 text-center">
            <FaDumbbell className="mx-auto mb-4 text-4xl text-[#FF8A00]" />

            <h3 className="text-lg font-bold">Fitness Profile Not Submitted</h3>

            <p className="mt-2 text-sm text-gray-400">
              Complete your fitness form to see your fitness information here.
            </p>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            <InfoCard
              icon={FaCalendarAlt}
              label="Date of Birth"
              value={formatDate(profile.birthDate)}
            />

            <InfoCard
              icon={FaWeight}
              label="Weight"
              value={`${profile.weight} kg`}
            />

            <InfoCard
              icon={FaRulerVertical}
              label="Height"
              value={`${profile.height} cm`}
            />

            <InfoCard
              icon={FaBullseye}
              label="Fitness Goal"
              value={profile.fitnessGoal}
            />

            <InfoCard
              icon={FaDumbbell}
              label="Fitness Level"
              value={profile.fitnessLevel}
            />

            <InfoCard
              icon={FaHeartbeat}
              label="Waist"
              value={profile.waist ? `${profile.waist} cm` : "Not provided"}
            />
          </div>
        )}
      </section>

      {/* Additional fitness details */}
      {profile && (
        <>
          <section>
            <SectionTitle>Fitness & Lifestyle Details</SectionTitle>

            <div className="grid gap-4 lg:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-[#171717] p-5">
                <div className="mb-4 flex items-center gap-3">
                  <FaUtensils className="text-xl text-[#FF8A00]" />
                  <h3 className="font-bold">Diet Information</h3>
                </div>

                <p className="whitespace-pre-wrap text-sm leading-7 text-gray-300">
                  {profile.dietDescription || "No diet information provided."}
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#171717] p-5">
                <div className="mb-4 flex items-center gap-3">
                  <FaDumbbell className="text-xl text-[#00C8FF]" />
                  <h3 className="font-bold">Exercise Routine</h3>
                </div>

                <p className="whitespace-pre-wrap text-sm leading-7 text-gray-300">
                  {profile.exerciseRoutine || "No exercise routine provided."}
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#171717] p-5 lg:col-span-2">
                <div className="mb-4 flex items-center gap-3">
                  <FaHeartbeat className="text-xl text-[#FF8A00]" />
                  <h3 className="font-bold">Medication Information</h3>
                </div>

                <p className="whitespace-pre-wrap text-sm leading-7 text-gray-300">
                  {profile.medications || "No medication information provided."}
                </p>
              </div>
            </div>
          </section>

          {/* PAR-Q */}
          <section>
            <SectionTitle>Physical Activity Readiness (PAR-Q)</SectionTitle>

            <div className="rounded-2xl border border-white/10 bg-[#171717] p-5">
              <Answer label="Heart condition" value={parQ.heartCondition} />
              <Answer
                label="Chest pain during activity"
                value={parQ.chestPainDuringActivity}
              />
              <Answer label="Chest pain at rest" value={parQ.chestPainAtRest} />
              <Answer
                label="Dizziness or loss of consciousness"
                value={parQ.dizzinessOrLossOfConsciousness}
              />
              <Answer
                label="Bone or joint problem"
                value={parQ.boneOrJointProblem}
              />
              <Answer
                label="Taking blood pressure medication"
                value={parQ.bloodPressureMedication}
              />
              <Answer
                label="Other reason to avoid activity"
                value={parQ.otherReasonToAvoidActivity}
              />
            </div>
          </section>

          {/* Lifestyle */}
          <section>
            <SectionTitle>Additional Information</SectionTitle>

            <div className="rounded-2xl border border-white/10 bg-[#171717] p-5">
              <Answer label="Smoking" value={additional.smoking} />
              <Answer label="Alcohol" value={additional.alcohol} />
              <Answer
                label="Medicine Details"
                value={additional.medicineDetails}
              />
              <Answer label="Recent Surgery" value={additional.recentSurgery} />
              <Answer
                label="Existing Injuries"
                value={additional.existingInjuries}
              />
            </div>
          </section>

          <div className="flex items-start gap-3 rounded-2xl border border-[#00C8FF]/20 bg-[#00C8FF]/5 p-4">
            <FaClock className="mt-1 shrink-0 text-[#00C8FF]" />
            <p className="text-xs leading-6 text-gray-400">
              Your fitness and health information is displayed for your
              reference. Please inform qualified gym staff about relevant health
              concerns before starting or changing your exercise routine.
            </p>
          </div>
        </>
      )}
    </div>
  );
};

export default Profile;
