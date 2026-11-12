import express from 'express';
import * as controller from '../Controllers/productController.js';
import { requireRole } from '../src/session.js';

const router = express.Router();
// Express 4 does not automatically catch errors from async handlers.
const handle = (fn) => (req, res, next) => Promise.resolve(fn(req, res)).catch(next);

// GET = View, POST = Create, PUT = Update, DELETE = Remove
router.get('/tasks', requireRole('customer'), handle(controller.listTasks));
router.get('/tasks/:id', requireRole('customer'), handle(controller.getTask));
router.post('/tasks', requireRole('customer'), handle(controller.createTask));
router.put('/tasks/:id', requireRole('customer'), handle(controller.updateTask));
router.delete('/tasks/:id', requireRole('customer'), handle(controller.deleteTask));

router.get('/services', requireRole('seller'), handle(controller.listServices));
router.get('/services/:id', requireRole('seller'), handle(controller.getService));
router.post('/services', requireRole('seller'), handle(controller.createService));
router.put('/services/:id', requireRole('seller'), handle(controller.updateService));
router.delete('/services/:id', requireRole('seller'), handle(controller.deleteService));

router.get('/categories', requireRole('customer', 'seller', 'admin'), handle(controller.listCategories));
router.get('/categories/:id', requireRole('customer', 'seller', 'admin'), handle(controller.getCategory));
router.post('/categories', requireRole('admin'), handle(controller.createCategory));
router.put('/categories/:id', requireRole('admin'), handle(controller.updateCategory));
router.delete('/categories/:id', requireRole('admin'), handle(controller.deleteCategory));

router.get('/users', requireRole('admin'), handle(controller.listUsers));
router.get('/users/:id', requireRole('admin'), handle(controller.getUser));
router.put('/users/:id/status', requireRole('admin'), handle(controller.updateProviderStatus));
router.delete('/users/:id', requireRole('admin'), handle(controller.deleteUser));

export default router;
