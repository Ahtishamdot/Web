import { Task, Service, Category, UserProfile, nextId } from '../models/models.js';
import { validateAction, positiveId } from '../src/validation.js';

function validate(req, res, action) {
  const result = validateAction(action, req.body);
  if (result.errors) {
    res.status(400).json({ message: 'Please correct the highlighted fields.', errors: result.errors });
    return null;
  }
  return result.data;
}

function idFromRequest(req, res) {
  const id = positiveId(req.params.id);
  if (!id) res.status(400).json({ message: 'Invalid numeric ID.' });
  return id;
}

const respondNotFound = (res) => res.status(404).json({ message: 'Record not found (or you do not own it).' });
const clean = (doc) => doc?.toObject ? (({ _id, ...rest }) => rest)(doc.toObject()) : doc;

async function categoryExists(name) { return Boolean(await Category.exists({ name })); }

export async function listTasks(req, res) {
  const records = await Task.find({ ownerEmail: req.auth.email }).sort({ id: 1 });
  res.json({ records: records.map(clean) });
}
export async function getTask(req, res) {
  const id = idFromRequest(req, res); if (!id) return;
  const record = await Task.findOne({ id, ownerEmail: req.auth.email });
  if (!record) return respondNotFound(res);
  res.json({ record: clean(record) });
}
export async function createTask(req, res) {
  const data = validate(req, res, 'postTask'); if (!data) return;
  if (!await categoryExists(data.category)) return res.status(400).json({ message: 'Choose an existing category.', errors: { category: 'Category does not exist.' } });
  const record = await Task.create({ ...data, id: await nextId('tasks'), status: 'Open', ownerEmail: req.auth.email });
  console.log(`[POST] Task #${record.id} created by ${req.auth.email}`);
  res.status(201).json({ message: `Task #${record.id} created.`, record: clean(record) });
}
export async function updateTask(req, res) {
  const id = idFromRequest(req, res); if (!id) return;
  const data = validate(req, res, 'updateTask'); if (!data) return;
  if (data.taskId !== id) return res.status(400).json({ message: 'Task ID mismatch.' });
  const { taskId, ...changes } = data;
  const record = await Task.findOneAndUpdate({ id, ownerEmail: req.auth.email }, { $set: changes }, { new: true, runValidators: true });
  if (!record) return respondNotFound(res);
  console.log(`[PUT] Task #${id} updated`);
  res.json({ message: `Task #${id} updated.`, record: clean(record) });
}
export async function deleteTask(req, res) {
  const id = idFromRequest(req, res); if (!id) return;
  const data = validate(req, res, 'cancelTask'); if (!data) return;
  if (data.taskId !== id) return res.status(400).json({ message: 'Task ID mismatch.' });
  const record = await Task.findOneAndDelete({ id, ownerEmail: req.auth.email });
  if (!record) return respondNotFound(res);
  console.log(`[DELETE] Task #${id} cancelled: ${data.reason}`);
  res.json({ message: `Task #${id} cancelled and deleted.` });
}

export async function listServices(req, res) {
  const records = await Service.find({ ownerEmail: req.auth.email }).sort({ id: 1 });
  res.json({ records: records.map(clean) });
}
export async function getService(req, res) {
  const id = idFromRequest(req, res); if (!id) return;
  const record = await Service.findOne({ id, ownerEmail: req.auth.email });
  if (!record) return respondNotFound(res);
  res.json({ record: clean(record) });
}
export async function createService(req, res) {
  const data = validate(req, res, 'addService'); if (!data) return;
  if (!await categoryExists(data.category)) return res.status(400).json({ message: 'Choose an existing category.', errors: { category: 'Category does not exist.' } });
  const record = await Service.create({ ...data, id: await nextId('services'), ownerEmail: req.auth.email });
  console.log(`[POST] Service #${record.id} created by ${req.auth.email}`);
  res.status(201).json({ message: `Service #${record.id} created.`, record: clean(record) });
}
export async function updateService(req, res) {
  const id = idFromRequest(req, res); if (!id) return;
  const data = validate(req, res, 'editService'); if (!data) return;
  if (data.serviceId !== id) return res.status(400).json({ message: 'Service ID mismatch.' });
  const { serviceId, ...changes } = data;
  const record = await Service.findOneAndUpdate({ id, ownerEmail: req.auth.email }, { $set: changes }, { new: true, runValidators: true });
  if (!record) return respondNotFound(res);
  console.log(`[PUT] Service #${id} updated`);
  res.json({ message: `Service #${id} updated.`, record: clean(record) });
}
export async function deleteService(req, res) {
  const id = idFromRequest(req, res); if (!id) return;
  const data = validate(req, res, 'removeService'); if (!data) return;
  if (data.serviceId !== id) return res.status(400).json({ message: 'Service ID mismatch.' });
  const record = await Service.findOneAndDelete({ id, ownerEmail: req.auth.email });
  if (!record) return respondNotFound(res);
  console.log(`[DELETE] Service #${id} removed: ${data.reason}`);
  res.json({ message: `Service #${id} removed.` });
}

export async function listCategories(req, res) {
  const records = await Category.find().sort({ id: 1 });
  res.json({ records: records.map(clean) });
}
export async function getCategory(req, res) {
  const id = idFromRequest(req, res); if (!id) return;
  const record = await Category.findOne({ id });
  if (!record) return respondNotFound(res);
  res.json({ record: clean(record) });
}
export async function createCategory(req, res) {
  const data = validate(req, res, 'addCategory'); if (!data) return;
  if (await categoryExists(data.name)) return res.status(409).json({ message: 'Category name already exists.', errors: { name: 'Please choose another name.' } });
  const record = await Category.create({ ...data, id: await nextId('categories') });
  console.log(`[POST] Category #${record.id} created`);
  res.status(201).json({ message: `Category #${record.id} created.`, record: clean(record) });
}
export async function updateCategory(req, res) {
  const id = idFromRequest(req, res); if (!id) return;
  const data = validate(req, res, 'addCategory'); if (!data) return;
  const existing = await Category.findOne({ id });
  if (!existing) return respondNotFound(res);
  if (data.name !== existing.name && await Category.exists({ name: data.name })) return res.status(409).json({ message: 'Category name already exists.' });
  if (data.name !== existing.name) {
    const used = await Service.exists({ category: existing.name }) || await Task.exists({ category: existing.name });
    if (used) return res.status(409).json({ message: 'Category is in use. Rename is blocked; edit its description/icon instead.' });
  }
  const record = await Category.findOneAndUpdate({ id }, { $set: data }, { new: true, runValidators: true });
  console.log(`[PUT] Category #${id} updated`);
  res.json({ message: `Category #${id} updated.`, record: clean(record) });
}
export async function deleteCategory(req, res) {
  const id = idFromRequest(req, res); if (!id) return;
  const record = await Category.findOne({ id });
  if (!record) return respondNotFound(res);
  const used = await Task.exists({ category: record.name }) || await Service.exists({ category: record.name });
  if (used) return res.status(409).json({ message: 'Category is used by a task or service. Remove those records first.' });
  await Category.deleteOne({ id });
  console.log(`[DELETE] Category #${id} removed`);
  res.json({ message: `Category #${id} deleted.` });
}

export async function listUsers(req, res) {
  const records = await UserProfile.find().sort({ id: 1 });
  res.json({ records: records.map(clean) });
}
export async function getUser(req, res) {
  const id = idFromRequest(req, res); if (!id) return;
  const record = await UserProfile.findOne({ id });
  if (!record) return respondNotFound(res);
  res.json({ record: clean(record) });
}
export async function updateProviderStatus(req, res) {
  const id = idFromRequest(req, res); if (!id) return;
  const data = validate(req, res, 'editProviderStatus'); if (!data) return;
  if (data.providerId !== id) return res.status(400).json({ message: 'Provider ID mismatch.' });
  const record = await UserProfile.findOneAndUpdate({ id, role: 'seller' }, { $set: { status: data.status, notes: data.notes } }, { new: true, runValidators: true });
  if (!record) return respondNotFound(res);
  console.log(`[PUT] Seller #${id} status: ${data.status}`);
  res.json({ message: `Provider #${id} status updated.`, record: clean(record) });
}
export async function deleteUser(req, res) {
  const id = idFromRequest(req, res); if (!id) return;
  const data = validate(req, res, 'removeUser'); if (!data) return;
  if (data.userId !== id) return res.status(400).json({ message: 'User ID mismatch.' });
  if (id === 3) return res.status(403).json({ message: 'Cannot delete the demo admin profile.' });
  const record = await UserProfile.findOneAndDelete({ id });
  if (!record) return respondNotFound(res);
  console.log(`[DELETE] User #${id}: ${data.reason}`);
  res.json({ message: `User profile #${id} deleted.` });
}
