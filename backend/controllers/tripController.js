import Trip from "../models/Trip.js";

export const getTrips = async (req, res) => {
  const trips = await Trip.find();
  res.json(trips);
};

export const addTrip = async (req, res) => {
  const { title, destination, startDate, endDate, budget, notes } = req.body;
  const newTrip = new Trip({ title, destination, startDate, endDate, budget, notes });
  await newTrip.save();
  res.status(201).json(newTrip);
};

export const deleteTrip = async (req, res) => {
  await Trip.findByIdAndDelete(req.params.id);
  res.json({ message: "Trip deleted" });
};

