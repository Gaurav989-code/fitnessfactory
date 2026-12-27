
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaWeight,
  FaChartLine,
  FaRuler,
  FaCamera,
  FaArrowDown,
  FaArrowUp,
  FaMinus,
  FaCalendarAlt,
  FaSyncAlt,
  FaTrash,
  FaExclamationTriangle,
  FaArrowRight,
} from "react-icons/fa";

import { useSelector } from "react-redux";

import { useGetMyMeasurementsQuery } from "../../features/measurements/measurementApi";
import { useDeleteProgressPhotoMutation } from "../../features/progress/photoApi";

const formatDate = (date) => {
  if (!date) return "-";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) return "-";

  return parsed.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const StatCard = ({ title, value, subtitle, icon: Icon }) => (
  <div className="min-w-0 rounded-2xl border border-white/10 bg-[#171717] p-4 sm:p-5">
    <div className="flex items-center justify-between gap-2">
      <p className="text-xs text-gray-400 sm:text-sm">{title}</p>

      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FF8A00]/10 text-[#FF8A00] sm:h-11 sm:w-11">
        <Icon />
      </div>
    </div>

    <h3 className="mt-4 break-words text-xl font-black text-white sm:text-2xl">
      {value ?? "-"}
    </h3>

    <p className="mt-1 text-xs text-gray-500">{subtitle}</p>
  </div>
);

const EmptyState = ({ message }) => (
  <div className="rounded-2xl border border-dashed border-white/10 bg-[#171717] p-6 text-center text-sm text-gray-500 sm:p-8">
    {message}
  </div>
);

const WeightChart = ({ records }) => {
  const points = useMemo(
    () =>
      records
        .filter((item) => item.weight?.value != null)
        .map((item) => ({
          date: item.measurementDate,
          weight: Number(item.weight.value),
        }))
        .filter((item) => Number.isFinite(item.weight))
        .sort(
          (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
        ),
    [records],
  );

  if (!points.length) {
    return <EmptyState message="No weight records available yet." />;
  }

  const width = 700;
  const height = 260;
  const padding = { top: 25, right: 25, bottom: 45, left: 45 };

  const values = points.map((point) => point.weight);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;

  const chartMin = min - range * 0.2;
  const chartMax = max + range * 0.2;

  const x = (index) =>
    points.length === 1
      ? width / 2
      : padding.left +
        (index / (points.length - 1)) *
          (width - padding.left - padding.right);

  const y = (value) =>
    height -
    padding.bottom -
    ((value - chartMin) / (chartMax - chartMin)) *
      (height - padding.top - padding.bottom);

  const line = points
    .map(
      (point, index) =>
        `${index === 0 ? "M" : "L"} ${x(index)} ${y(point.weight)}`,
    )
    .join(" ");

  const area = `${line} L ${x(points.length - 1)} ${
    height - padding.bottom
  } L ${x(0)} ${height - padding.bottom} Z`;

  return (
    <div className="w-full min-w-0">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-sm text-gray-400">Weight history</p>

          <p className="mt-1 text-2xl font-black text-white">
            {points[points.length - 1].weight} kg
          </p>
        </div>

        <span className="rounded-full bg-[#FF8A00]/10 px-3 py-1 text-xs text-[#FF8A00]">
          {points.length} records
        </span>
      </div>

      <div className="w-full overflow-hidden">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-auto w-full"
          role="img"
          aria-label="Weight progress chart"
        >
          <defs>
            <linearGradient id="weightArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FF8A00" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#FF8A00" stopOpacity="0" />
            </linearGradient>
          </defs>

          {[0, 1, 2, 3].map((step) => {
            const gridY =
              padding.top +
              (step / 3) * (height - padding.top - padding.bottom);

            return (
              <g key={step}>
                <line
                  x1={padding.left}
                  x2={width - padding.right}
                  y1={gridY}
                  y2={gridY}
                  stroke="#333"
                  strokeDasharray="4 5"
                />

                <text
                  x={padding.left - 8}
                  y={gridY + 4}
                  fill="#888"
                  fontSize="11"
                  textAnchor="end"
                >
                  {(chartMax - (step / 3) * (chartMax - chartMin)).toFixed(1)}
                </text>
              </g>
            );
          })}

          <path d={area} fill="url(#weightArea)" />

          <path
            d={line}
            fill="none"
            stroke="#FF8A00"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {points.map((point, index) => (
            <g key={`${point.date}-${index}`}>
              <circle
                cx={x(index)}
                cy={y(point.weight)}
                r="5"
                fill="#FF8A00"
                stroke="#171717"
                strokeWidth="2"
              />

              {points.length <= 8 && (
                <text
                  x={x(index)}
                  y={height - 15}
                  fill="#999"
                  fontSize="10"
                  textAnchor="middle"
                >
                  {formatDate(point.date)}
                </text>
              )}
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
};

export default function Progress() {
  const user = useSelector((state) => state.auth?.user);

  const membershipEndDate = user?.membershipEndDate
    ? new Date(user.membershipEndDate)
    : null;

  const hasValidEndDate =
    membershipEndDate && !Number.isNaN(membershipEndDate.getTime());

  const membershipExpired =
    user?.membershipStatus !== "active" ||
    !hasValidEndDate ||
    membershipEndDate.getTime() <= Date.now();

  const { data, isLoading, isError, refetch, isFetching } =
    useGetMyMeasurementsQuery();

  const [deleteProgressPhoto, { isLoading: isDeletingPhoto }] =
    useDeleteProgressPhotoMutation();

  const [deletingPhotoKey, setDeletingPhotoKey] = useState(null);

  const measurements = Array.isArray(data?.measurements)
    ? data.measurements
    : Array.isArray(data)
      ? data
      : [];

  const sortedMeasurements = useMemo(
    () =>
      [...measurements].sort(
        (a, b) =>
          new Date(a.measurementDate).getTime() -
          new Date(b.measurementDate).getTime(),
      ),
    [measurements],
  );

  const weightRecords = sortedMeasurements.filter(
    (item) => item.weight?.value != null,
  );

  const bodyRecords = sortedMeasurements.filter(
    (item) =>
      item.bodyMeasurements &&
      Object.values(item.bodyMeasurements).some((value) => value != null),
  );

  const latestWeight = weightRecords.at(-1)?.weight?.value;
  const firstWeight = weightRecords[0]?.weight?.value;

  const weightChange =
    firstWeight != null && latestWeight != null
      ? latestWeight - firstWeight
      : null;

  const trackingDays =
    sortedMeasurements.length > 0
      ? Math.max(
          1,
          Math.ceil(
            (new Date(sortedMeasurements.at(-1).measurementDate) -
              new Date(sortedMeasurements[0].measurementDate)) /
              (1000 * 60 * 60 * 24),
          ) + 1,
        )
      : 0;

  // PROGRESS PHOTOS
  const photoItems = sortedMeasurements.flatMap((record) =>
    ["front", "back", "side"]
      .filter((side) => record.progressPhotos?.[side]?.url)
      .map((side) => ({
        url: record.progressPhotos[side].url,
        side,
        date: record.measurementDate,
        id: record._id,
      })),
  );

  // GROUP PHOTOS BY MEASUREMENT DATE
  const photoGroups = useMemo(() => {
    const groups = {};

    photoItems.forEach((photo) => {
      const dateKey = photo.date
        ? new Date(photo.date).toISOString().slice(0, 10)
        : "unknown";

      if (!groups[dateKey]) {
        groups[dateKey] = {
          date: photo.date,
          photos: [],
        };
      }

      groups[dateKey].photos.push(photo);
    });

    return Object.entries(groups)
      .sort((a, b) => {
        if (a[0] === "unknown") return 1;
        if (b[0] === "unknown") return -1;
        return b[0].localeCompare(a[0]);
      })
      .map(([dateKey, group]) => ({
        dateKey,
        ...group,
      }));
  }, [photoItems]);

  const sortedBodyRecords = [...bodyRecords].reverse();

  const handleDeletePhoto = async (photo) => {
    const confirmed = window.confirm(
      `Are you sure you want to permanently delete your ${photo.side} photo?`,
    );

    if (!confirmed) return;

    const key = `${photo.id}-${photo.side}`;
    setDeletingPhotoKey(key);

    try {
      await deleteProgressPhoto({
        measurementId: photo.id,
        view: photo.side,
      }).unwrap();

      await refetch();
    } catch (error) {
      console.error("Photo deletion error:", error);

      window.alert(
        error?.data?.message ||
          "Unable to delete this photo. Please try again.",
      );
    } finally {
      setDeletingPhotoKey(null);
    }
  };

  return (
    <div className="min-h-screen min-w-0 w-full space-y-6 overflow-x-hidden bg-[#080808] p-4 text-white sm:space-y-8 sm:p-6 lg:p-8">

      {/* HEADER */}
      <div className="flex min-w-0 flex-wrap items-center justify-between gap-4">
        <div className="min-w-0">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#00C8FF] sm:text-sm">
            Fitness Journey
          </p>

          <h1 className="text-2xl font-black sm:text-4xl">
            My <span className="text-[#FF8A00]">Progress</span>
          </h1>

          <p className="mt-2 text-xs leading-relaxed text-gray-400 sm:text-sm">
            Track your fitness journey and see how far you have come.
          </p>
        </div>

        <button
          type="button"
          onClick={refetch}
          disabled={isFetching}
          className="flex shrink-0 items-center gap-2 rounded-full border border-white/10 px-3 py-2 text-xs text-gray-300 transition hover:border-[#FF8A00] hover:text-[#FF8A00] disabled:opacity-50 sm:px-4 sm:py-2.5 sm:text-sm"
        >
          <FaSyncAlt className={isFetching ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      {/* MEMBERSHIP WARNING */}
      {membershipExpired && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border border-red-500/30 bg-red-500/5 p-4 sm:p-6"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-500/10 text-red-400 sm:h-11 sm:w-11">
                <FaExclamationTriangle />
              </div>

              <div className="min-w-0">
                <h3 className="font-bold text-red-400">
                  Membership Expired or Inactive
                </h3>

                <p className="mt-1 text-xs leading-relaxed text-gray-400 sm:text-sm">
                  You can view your previous fitness records and photos, but
                  adding new measurements and uploading progress photos is
                  unavailable until your membership is renewed and approved.
                </p>

                {hasValidEndDate && (
                  <p className="mt-2 text-xs text-gray-500">
                    Membership ended: {formatDate(user.membershipEndDate)}
                  </p>
                )}
              </div>
            </div>

            <Link
              to="/member/renew-membership"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#FF8A00] px-5 py-3 text-sm font-bold text-black transition hover:bg-[#ffa733]"
            >
              Renew Membership <FaArrowRight />
            </Link>
          </div>
        </motion.div>
      )}

      {isLoading ? (
        <div className="rounded-2xl border border-white/10 bg-[#171717] p-10 text-center text-gray-400">
          Loading your progress...
        </div>
      ) : isError ? (
        <div className="rounded-2xl border border-red-500/20 bg-[#171717] p-8 text-center">
          <p className="text-red-400">
            Unable to load your measurement history.
          </p>

          <button
            type="button"
            onClick={refetch}
            className="mt-4 rounded-full bg-[#FF8A00] px-5 py-2 font-bold text-black"
          >
            Try Again
          </button>
        </div>
      ) : (
        <>
          {/* SUMMARY */}
          <div className="grid min-w-0 grid-cols-2 gap-3 xl:grid-cols-4 sm:gap-4">
            <StatCard
              title="First Weight"
              value={firstWeight != null ? `${firstWeight} kg` : "--"}
              subtitle="Your first recorded weight"
              icon={FaWeight}
            />

            <StatCard
              title="Latest Weight"
              value={latestWeight != null ? `${latestWeight} kg` : "--"}
              subtitle="Your latest recorded weight"
              icon={FaChartLine}
            />

            <StatCard
              title="Weight Change"
              value={
                weightChange == null
                  ? "--"
                  : `${weightChange > 0 ? "+" : ""}${weightChange.toFixed(1)} kg`
              }
              subtitle="Difference between recorded weights"
              icon={
                weightChange == null || weightChange === 0
                  ? FaMinus
                  : weightChange > 0
                    ? FaArrowUp
                    : FaArrowDown
              }
            />

            <StatCard
              title="Tracking Days"
              value={trackingDays}
              subtitle="Days since your first record"
              icon={FaCalendarAlt}
            />
          </div>

          {/* WEIGHT CHART */}
          <section className="min-w-0 overflow-hidden rounded-2xl border border-white/10 bg-[#171717] p-4 sm:p-7">
            <WeightChart records={weightRecords} />
          </section>

          {/* BODY MEASUREMENTS */}
          <section className="min-w-0">
            <div className="mb-5 flex items-center gap-3">
              <FaRuler className="shrink-0 text-xl text-[#00C8FF]" />
              <h2 className="text-lg font-bold sm:text-xl">
                Body Measurement History
              </h2>
            </div>

            {sortedBodyRecords.length === 0 ? (
              <EmptyState message="No body measurement records available yet." />
            ) : (
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#171717]">

                {/* DESKTOP TABLE */}
                <div className="hidden overflow-x-auto sm:block">
                  <table className="w-full min-w-[600px] text-left text-sm">
                    <thead className="bg-white/5 text-gray-400">
                      <tr>
                        <th className="p-4">Date</th>
                        <th className="p-4">Chest</th>
                        <th className="p-4">Waist</th>
                        <th className="p-4">Hips</th>
                        <th className="p-4">Thigh</th>
                      </tr>
                    </thead>

                    <tbody>
                      {sortedBodyRecords.map((record) => {
                        const body = record.bodyMeasurements || {};

                        return (
                          <tr
                            key={record._id}
                            className="border-t border-white/5 transition hover:bg-white/[0.02]"
                          >
                            <td className="p-4">
                              {formatDate(record.measurementDate)}
                            </td>
                            <td className="p-4">{body.chest ?? "--"}</td>
                            <td className="p-4">{body.waist ?? "--"}</td>
                            <td className="p-4">{body.hips ?? "--"}</td>
                            <td className="p-4">{body.thigh ?? "--"}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* MOBILE COMPACT LIST */}
                <div className="divide-y divide-white/5 sm:hidden">
                  {sortedBodyRecords.map((record) => {
                    const body = record.bodyMeasurements || {};

                    return (
                      <div key={record._id} className="p-4">
                        <p className="mb-3 flex items-center gap-2 text-sm font-semibold text-white">
                          <FaCalendarAlt className="text-[#FF8A00]" />
                          {formatDate(record.measurementDate)}
                        </p>

                        <div className="grid grid-cols-2 gap-3">
                          {[
                            ["Chest", body.chest],
                            ["Waist", body.waist],
                            ["Hips", body.hips],
                            ["Thigh", body.thigh],
                          ].map(([label, value]) => (
                            <div
                              key={label}
                              className="rounded-lg bg-white/[0.04] p-3"
                            >
                              <p className="text-[10px] uppercase tracking-wider text-gray-500">
                                {label}
                              </p>

                              <p className="mt-1 text-sm font-bold text-white">
                                {value ?? "--"}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </section>

          {/* PROGRESS PHOTOS */}
          <section className="min-w-0">
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <FaCamera className="shrink-0 text-xl text-[#FF8A00]" />

              <h2 className="text-lg font-bold sm:text-xl">
                Progress Photos
              </h2>

              <span className="rounded-full bg-[#FF8A00]/10 px-3 py-1 text-xs text-[#FF8A00]">
                {photoItems.length} Photos
              </span>
            </div>

            {photoGroups.length === 0 ? (
              <EmptyState message="You haven't uploaded any progress photos yet. Upload photos from My Measurements." />
            ) : (
              <div className="space-y-5">
                {photoGroups.map((group) => (
                  <div
                    key={group.dateKey}
                    className="overflow-hidden rounded-2xl border border-white/10 bg-[#171717]"
                  >
                    {/* DATE HEADING */}
                    <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-white/[0.03] px-4 py-4 sm:px-5">
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FF8A00]/10 text-[#FF8A00]">
                          <FaCalendarAlt />
                        </div>

                        <div className="min-w-0">
                          <h3 className="text-sm font-bold text-white">
                            {formatDate(group.date)}
                          </h3>

                          <p className="mt-1 text-[10px] text-gray-500">
                            Photos uploaded on this date
                          </p>
                        </div>
                      </div>

                      <span className="shrink-0 rounded-full bg-[#FF8A00]/10 px-3 py-1 text-[10px] font-semibold text-[#FF8A00]">
                        {group.photos.length}{" "}
                        {group.photos.length === 1 ? "Photo" : "Photos"}
                      </span>
                    </div>

                    {/* DATE-WISE PHOTO LIST */}
                    <div className="divide-y divide-white/5">
                      {group.photos.map((photo) => {
                        const photoKey = `${photo.id}-${photo.side}`;

                        return (
                          <div
                            key={photoKey}
                            className="flex min-w-0 items-center gap-3 p-3 transition hover:bg-white/[0.02] sm:gap-4 sm:p-4"
                          >
                            {/* THUMBNAIL */}
                            <a
                              href={photo.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="h-[76px] w-[76px] shrink-0 overflow-hidden rounded-xl border border-white/10 bg-black sm:h-24 sm:w-24"
                              aria-label={`View ${photo.side} progress photo`}
                            >
                              <img
                                src={photo.url}
                                alt={`${photo.side} progress`}
                                loading="lazy"
                                className="h-full w-full object-cover transition duration-300 hover:scale-105"
                              />
                            </a>

                            {/* PHOTO DETAILS */}
                            <div className="min-w-0 flex-1">
                              <h4 className="text-sm font-bold capitalize text-white">
                                {photo.side} View
                              </h4>

                              <p className="mt-1 text-xs text-gray-400">
                                {formatDate(photo.date)}
                              </p>

                              <p className="mt-2 text-[10px] text-gray-500">
                                Fitness progress photo
                              </p>
                            </div>

                            {/* DELETE BUTTON */}
                            <button
                              type="button"
                              disabled={isDeletingPhoto}
                              onClick={() => handleDeletePhoto(photo)}
                              className="flex shrink-0 items-center gap-2 rounded-lg bg-red-500/10 px-3 py-2.5 text-xs font-semibold text-red-400 transition hover:bg-red-500/20 disabled:cursor-not-allowed disabled:opacity-50"
                              aria-label={`Delete ${photo.side} photo`}
                            >
                              <FaTrash size={12} />

                              <span className="hidden sm:inline">
                                {deletingPhotoKey === photoKey
                                  ? "Deleting..."
                                  : "Delete"}
                              </span>
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
}
