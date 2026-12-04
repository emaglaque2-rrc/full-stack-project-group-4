import type { Equipment } from '../../types/equipment';

interface EquipmentItemProps {
    equipment: Equipment;
    onRemove?: () => void; // Optional callback for removing the equipment item
}

/**
 * Displays one equipment record and an optional removal button.
 * 
 * Calls the supplied onRemove callback when removal is requested.
 * The parent connects this action to useEquipment, equipmentService, and
 * equipmentRepository.
 * 
 * This component handles presentation and forwards the user's action.
 * It doesn'tt validat e business rules or access stored data directly.
 */
function EquipmentItem({ 
    equipment, onRemove 
    }: EquipmentItemProps) {
    return (
        <article className="equipment-item">
            { /* Note: The images are in the public directory because they are static assets,
            and so I don't need to import them in the component. */ }
            <img
                src={`/images/equipment-images/${equipment.picture}`}
                alt={`Image of ${equipment.name}`}
            />
            <h3>{equipment.name}</h3>

            <p className="equipment-item__description">
                {equipment.description}
            </p>
            
            <div className="equipment-item__details">
                <p><strong>Quantity:</strong> {equipment.quantity}</p>
                {/* The dash represents a value that hasn’t been supplied. A genuine availability of 0 still displays as 0. */}
                <p><strong>Available:</strong> {equipment.availableQuantity ?? "—"}</p>
                <p><strong>Condition:</strong> {equipment.condition}</p>
                <p><strong>Location:</strong> {equipment.location}</p>
                <p><strong>Category:</strong> {equipment.category}</p>
            </div>

            {onRemove && (
                <button type="button" onClick={onRemove}>
                    Remove equipment
                </button>
            )}
            
        </article>
    );
}

export default EquipmentItem;