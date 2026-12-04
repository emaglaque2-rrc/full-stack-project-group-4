import { Router } from "express";
import { equipmentController } from "../controllers/equipmentController";
import { validateEquipmentId } from "../validations/equipmentValidation";

const router = Router();

// Retrieve all equipment.
router.get(
    "/",
    equipmentController.getAll
);

export default router;