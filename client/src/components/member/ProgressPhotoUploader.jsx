import { useState } from "react";
import { FaCamera, FaUpload, FaCheckCircle, FaSpinner } from "react-icons/fa";
import { useUploadProgressPhotosMutation } from "../../features/progress/photoApi";

const photoTypes = [
  { key: "front", label: "Front View" },
  { key: "back", label: "Back View" },
  { key: "side", label: "Side View" },
];

export default function ProgressPhotoUploader({ measurementId, onUploaded }) {
  const [photos, setPhotos] = useState({
    front: null,
    back: null,
    side: null,
  });

  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  const [uploadPhotos, { isLoading }] = useUploadProgressPhotosMutation();

  const handleFileChange = (side, file) => {
    setMessage("");
    setSuccess(false);

    if (!file) return;

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setMessage("Only JPG, PNG and WebP images are allowed.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setMessage("Each image must be smaller than 5 MB.");
      return;
    }

    setPhotos((previous) => ({
      ...previous,
      [side]: file,
    }));
  };

  const handleUpload = async () => {
    if (!measurementId) {
      setMessage("Measurement ID is missing.");
      return;
    }

    if (!Object.values(photos).some(Boolean)) {
      setMessage("Please select at least one photo.");
      return;
    }

    setMessage("Uploading photos. Please keep this page open...");
    setSuccess(false);

    try {
      const result = await uploadPhotos({
        measurementId,
        photos,
      }).unwrap();

      setPhotos({ front: null, back: null, side: null });
      setSuccess(true);
      setMessage(result?.message || "Photos uploaded and saved successfully.");

      await onUploaded?.();
    } catch (error) {
      console.error("Photo upload failed:", error);

      setMessage(
        error?.data?.message ||
          error?.error ||
          "Upload failed. Please try again.",
      );
    }
  };

  const selectedCount = Object.values(photos).filter(Boolean).length;

  return (
    <div className="rounded-2xl border border-white/10 bg-[#171717] p-5 sm:p-6">
      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FF8A00]/10 text-[#FF8A00]">
          <FaCamera />
        </div>
        <div>
          <h3 className="font-bold text-white">Progress Photos</h3>
          <p className="text-xs text-gray-400">
            Upload Front, Back and Side views.
          </p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {photoTypes.map(({ key, label }) => (
          <label
            key={key}
            className={`flex min-h-36 cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed p-4 text-center ${
              photos[key]
                ? "border-green-500/50 bg-green-500/5"
                : "border-white/20 bg-black/20 hover:border-[#FF8A00]"
            }`}
          >
            {photos[key] ? (
              <FaCheckCircle className="mb-3 text-2xl text-green-400" />
            ) : (
              <FaCamera className="mb-3 text-2xl text-[#FF8A00]" />
            )}

            <span className="text-sm font-semibold text-white">{label}</span>

            <span className="mt-1 max-w-full break-all text-xs text-gray-400">
              {photos[key]?.name || "Choose image"}
            </span>

            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="hidden"
              disabled={isLoading}
              onChange={(event) => {
                handleFileChange(key, event.target.files?.[0]);
                event.target.value = "";
              }}
            />
          </label>
        ))}
      </div>

      <p className="mt-3 text-xs text-gray-500">
        JPG, PNG or WebP. Maximum 5 MB per photo.
      </p>

      {message && (
        <div
          className={`mt-5 flex items-center gap-3 rounded-xl border p-4 text-sm ${
            success
              ? "border-green-500/20 bg-green-500/10 text-green-400"
              : isLoading
                ? "border-[#00C8FF]/20 bg-[#00C8FF]/10 text-[#00C8FF]"
                : "border-red-500/20 bg-red-500/10 text-red-400"
          }`}
        >
          {isLoading ? (
            <FaSpinner className="shrink-0 animate-spin" />
          ) : success ? (
            <FaCheckCircle className="shrink-0" />
          ) : null}

          {message}
        </div>
      )}

      <button
        type="button"
        onClick={handleUpload}
        disabled={isLoading || !selectedCount || !measurementId}
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#FF8A00] px-6 py-4 font-bold text-black transition hover:bg-[#ffa733] disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isLoading ? (
          <>
            <FaSpinner className="animate-spin" />
            Uploading {selectedCount} photo(s)...
          </>
        ) : (
          <>
            <FaUpload />
            Upload {selectedCount || ""} Photos
          </>
        )}
      </button>

      {isLoading && (
        <p className="mt-3 text-center text-xs text-gray-500">
          Please don't refresh or close this page until upload finishes.
        </p>
      )}
    </div>
  );
}
