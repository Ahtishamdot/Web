import mongoose from 'mongoose';

// Mongoose schemas describe MongoDB documents (not Zod form schemas).
const { Schema, model } = mongoose;
const numberId = { type: Number, required: true, unique: true, min: 1 };
const opts = { timestamps: true, versionKey: false };

export const Task = model('Task', new Schema({
  id: numberId,
  ownerEmail: { type: String, required: true },
  title: { type: String, required: true },
  category: { type: String, required: true },
  city: { type: String, required: true },
  budget: { type: Number, required: true },
  details: { type: String, required: true },
  status: { type: String, default: 'Open' },
}, opts));

export const Service = model('Service', new Schema({
  id: numberId,
  ownerEmail: { type: String, required: true },
  name: { type: String, required: true },
  category: { type: String, required: true },
  price: { type: Number, required: true },
  availability: { type: String, required: true },
  description: { type: String, required: true },
}, opts));

export const Category = model('Category', new Schema({
  id: numberId,
  name: { type: String, required: true, unique: true },
  icon: { type: String, required: true },
  description: { type: String, required: true },
}, opts));

// Demo profiles for admin GET/PUT/DELETE. Passwords are never stored in these records.
export const UserProfile = model('UserProfile', new Schema({
  id: numberId,
  email: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  role: { type: String, enum: ['customer', 'seller', 'admin'], required: true },
  status: { type: String, enum: ['Verified', 'Pending', 'Suspended'], default: 'Pending' },
  notes: { type: String, default: '' },
}, opts));

const Counter = model('Counter', new Schema({
  _id: String,
  value: { type: Number, default: 0 },
}, { versionKey: false }));

// Consecutive numeric IDs match the existing Task ID / Service ID form fields.
export async function nextId(resource) {
  const counter = await Counter.findByIdAndUpdate(
    resource, { $inc: { value: 1 } }, { upsert: true, new: true }
  );
  return counter.value;
}

export async function seedDemoData() {
  if (await Category.countDocuments() === 0) {
    const defaultNames = ['Maids & cleaners', 'Electricians', 'Plumbers', 'Tutors', 'Cooks', 'Drivers'];
    for (const name of defaultNames) {
      await Category.create({ id: await nextId('categories'), name, icon: '🛠️', description: `Services for ${name.toLowerCase()}` });
    }
  }
  if (await UserProfile.countDocuments() === 0) {
    const profiles = [
      { id: 1, email: 'customer@bharosa.pk', name: 'Demo Customer', role: 'customer' },
      { id: 2, email: 'seller@bharosa.pk', name: 'Demo Seller', role: 'seller' },
      { id: 3, email: 'admin@bharosa.pk', name: 'Demo Admin', role: 'admin' },
    ];
    await UserProfile.insertMany(profiles);
  }
}
