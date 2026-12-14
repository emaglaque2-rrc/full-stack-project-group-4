import { Router } from "express";
import { equipmentController } from "../controllers/equipmentController.js";
import { 
    validateEquipmentId,
    validateEquipmentBody
} from "../validations/equipmentValidation.js";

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
router.post(
  "/",
  validateEquipmentBody,
  equipmentController.add
);

// Validate the equipment ID before deleting the record.
router.delete(
  "/:id",
  validateEquipmentId,
  equipmentController.remove
);

export default router;