const Appliance = require("../models/Appliance");
const Service = require("../models/Service");

// Check the data, save the record, then update the appliance date
async function saveService(service, res, code) {
  const appliance = await Appliance.findOne({ _id: service.applianceId, userId: service.userId });
  if (!appliance) return res.status(400).json({ message: "Please select a valid appliance" });
  if (service.serviceDate > new Date()) {
    return res.status(400).json({ message: "Service date cannot be in the future" });
  }
  await service.save();
  if (service.serviceDate > appliance.lastServiceDate) {
    appliance.lastServiceDate = service.serviceDate;
    await appliance.save();
  }
  res.status(code).json(service);
}

async function getAll(req, res) {
  const list = await Service.find({ userId: req.userId }).populate("applianceId", "name").sort({ serviceDate: -1 });
  res.json(list);
}

async function create(req, res) {
  await saveService(new Service({ ...req.body, userId: req.userId }), res, 201);
}

async function update(req, res) {
  const service = await Service.findOne({ _id: req.params.id, userId: req.userId });
  if (!service) return res.status(404).json({ message: "Record not found" });
  service.set({ ...req.body, userId: req.userId });
  await saveService(service, res, 200);
}

async function remove(req, res) {
  const service = await Service.findOneAndDelete({ _id: req.params.id, userId: req.userId });
  if (!service) return res.status(404).json({ message: "Record not found" });
  res.json({ message: "Record deleted" });
}

module.exports = { getAll, create, update, remove };
