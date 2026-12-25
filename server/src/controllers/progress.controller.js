import Measurement from "../models/Measurement.js";

// GET /api/progress/summary
export const getProgressSummary = async (req, res, next) => {
  try {
    const measurements = await Measurement.find({
      user: req.user._id,
    }).sort({ measurementDate: 1 });

    if (!measurements.length) {
      return res.status(200).json({
        success: true,
        summary: null,
        message: "No measurements found yet.",
      });
    }

    const first = measurements[0];
    const latest = measurements[measurements.length - 1];

    const firstWeight = first.weight?.value;
    const latestWeight = latest.weight?.value;

    let weightChange = null;

    if (
      Number.isFinite(firstWeight) &&
      Number.isFinite(latestWeight) &&
      first.weight?.unit === latest.weight?.unit
    ) {
      weightChange = Number((latestWeight - firstWeight).toFixed(2));
    }

    const firstDate = new Date(first.measurementDate);
    const latestDate = new Date(latest.measurementDate);

    const trackingDays = Math.max(
      1,
      Math.ceil((latestDate - firstDate) / (1000 * 60 * 60 * 24)) + 1,
    );

    return res.status(200).json({
      success: true,
      summary: {
        totalMeasurements: measurements.length,
        trackingDays,
        startingWeight: first.weight || null,
        currentWeight: latest.weight || null,
        weightChange,
        bmi: latest.bmi ?? null,
        latestHeight: latest.height || null,
        latestBodyMeasurements: latest.bodyMeasurements || {},
        firstMeasurementDate: first.measurementDate,
        latestMeasurementDate: latest.measurementDate,
      },
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/progress/weight
export const getWeightHistory = async (req, res, next) => {
  try {
    const measurements = await Measurement.find({
      user: req.user._id,
      "weight.value": { $exists: true, $ne: null },
    })
      .select("weight measurementDate")
      .sort({ measurementDate: 1 })
      .lean();

    const history = measurements.map((item) => ({
      date: item.measurementDate,
      value: item.weight?.value,
      unit: item.weight?.unit,
    }));

    return res.status(200).json({
      success: true,
      count: history.length,
      history,
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/progress/body-measurements
export const getBodyMeasurementHistory = async (req, res, next) => {
  try {
    const measurements = await Measurement.find({
      user: req.user._id,
    })
      .select("bodyMeasurements measurementUnit measurementDate")
      .sort({ measurementDate: 1 })
      .lean();

    const history = measurements
      .filter((item) => item.bodyMeasurements)
      .map((item) => ({
        date: item.measurementDate,
        unit: item.measurementUnit || "cm",
        measurements: item.bodyMeasurements,
      }));

    return res.status(200).json({
      success: true,
      count: history.length,
      history,
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/progress/photos
export const getPhotoTimeline = async (req, res, next) => {
  try {
    const measurements = await Measurement.find({
      user: req.user._id,
    })
      .select("measurementDate progressPhotos")
      .sort({ measurementDate: -1 })
      .lean();

    const timeline = measurements
      .map((item) => ({
        measurementId: item._id,
        date: item.measurementDate,
        photos: {
          front: item.progressPhotos?.front?.url || null,
          back: item.progressPhotos?.back?.url || null,
          side: item.progressPhotos?.side?.url || null,
        },
      }))
      .filter((item) => Object.values(item.photos).some(Boolean));

    return res.status(200).json({
      success: true,
      count: timeline.length,
      timeline,
    });
  } catch (error) {
    next(error);
  }
};
