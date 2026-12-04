import { Router } from "express";
import { equipmentController } from "../controllers/equipmentController";
import { validateEquipmentId } from "../validations/equipmentValidation";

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

export default router;