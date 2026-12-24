const Appliance = require("../models/Appliance");
const Service = require("../models/Service");

// Add the next service date and status to an appliance
function addStatus(appliance) {
  const item = appliance.toObject();
  const next = new Date(item.lastServiceDate);
  const day = next.getUTCDate();
  next.setUTCMonth(next.getUTCMonth() + item.intervalMonths);
  // Example: 31 Jan + 1 month should give the end of February
  if (next.getUTCDate() !== day) next.setUTCDate(0);

  const today = new Date(new Date().toISOString().slice(0, 10));
  const daysLeft = Math.round((next - today) / (1000 * 60 * 60 * 24));

  let status = "Up to Date";
  if (daysLeft < 0) status = "Overdue";
  else if (daysLeft <= 30) status = "Due Soon";

  return { ...item, nextServiceDate: next, status };
}

async function getAll(req, res) {
  const list = await Appliance.find({ userId: req.userId }).sort({ createdAt: -1 });
  res.json(list.map(addStatus));
}

async function getOne(req, res) {
  const item = await Appliance.findOne({ _id: req.params.id, userId: req.userId });
  if (!item) return res.status(404).json({ message: "Appliance not found" });
  res.json(addStatus(item));
}

async function create(req, res) {
  const item = await Appliance.create({ ...req.body, userId: req.userId });
  res.status(201).json(addStatus(item));
}

async function update(req, res) {
  const item = await Appliance.findOne({ _id: req.params.id, userId: req.userId });
  if (!item) return res.status(404).json({ message: "Appliance not found" });
  item.set({ ...req.body, userId: req.userId });
  await item.save(); // save() runs the validations again
  res.json(addStatus(item));
}

async function remove(req, res) {
  const item = await Appliance.findOneAndDelete({ _id: req.params.id, userId: req.userId });
  if (!item) return res.status(404).json({ message: "Appliance not found" });
  await Service.deleteMany({ applianceId: item._id }); // delete its history too
  res.json({ message: "Appliance deleted" });
}

async function dashboard(req, res) {
  const list = (await Appliance.find({ userId: req.userId }).sort({ createdAt: -1 })).map(addStatus);
  const count = (status) => list.filter((a) => a.status === status).length;
  res.json({
    total: list.length,
    upToDate: count("Up to Date"),
    dueSoon: count("Due Soon"),
    overdue: count("Overdue"),
    upcoming: [...list].sort((a, b) => a.nextServiceDate - b.nextServiceDate).slice(0, 5),
    recent: list.slice(0, 3),
  });
}

module.exports = { getAll, getOne, create, update, remove, dashboard };
