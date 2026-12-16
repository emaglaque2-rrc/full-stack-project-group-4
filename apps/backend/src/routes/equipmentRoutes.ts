import { Router } from "express";
import { equipmentController } from "../controllers/equipmentController.js";
import { 
    validateEquipmentId,
    validateEquipmentBody
} from "../validations/equipmentValidation.js";
import { requireAdmin } from "../middleware/requireAdmin.js";

const router = Router();

// Retrieve all equipment.
router.get(
    "/",
    equipmentController.getAll
);

// Validate the equipment ID before retrieving a single record.
router.get(
    "/:id",
    validateEquipmentId,
    equipmentController.getById
);

// Validate equipment data before creating a database record.
// Only authenticated users with admin privileges can add new equipment.
router.post(
  "/",
  requireAdmin,
  validateEquipmentBody,
  equipmentController.add
);

// Validate the equipment ID before deleting the record.
// Only authenticated users with admin privileges can delete equipment.
router.delete(
  "/:id",
  requireAdmin,
  validateEquipmentId,
  equipmentController.remove
);

export default router;