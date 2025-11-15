import express from "express"
const router = express.Router()
import { adminAuth } from "../middleware/adminAuth.js"
import * as adminController from "../controller/adminController.js"
import { register } from "../controller/authController.js"




router.post('/admin/login',adminController.adminLogin);

router.get('/admin/product', adminAuth, adminController.getAllProducts);
router.post('/admin/product', adminAuth, adminController.createProduct);
router.put('/admin/product/:id', adminAuth, adminController.updateProduct);
router.delete('/admin/product/:id',adminAuth,adminController.deleteProduct)

router.post('/admin/categories', adminAuth, adminController.createCategory);
router.get('/admin/categories', adminAuth, adminController.getCategory);
router.put('/admin/categories/:id', adminAuth, adminController.updateCategory);
router.delete('/admin/categories/:id', adminAuth, adminController.deleteCategory);
export default router