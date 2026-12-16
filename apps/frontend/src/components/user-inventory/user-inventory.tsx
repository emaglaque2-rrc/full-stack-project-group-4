// @ts-ignore -- CSS imports are resolved by the frontend bundler.
import './user-inventory.css';
import type { User } from '../../types/user';
import type { UserInventoryProps } from '../../types/userInventoryProps';
import { useState } from 'react';
import { useFormInput } from '../../hooks/useFormInput';

function UserInventory({
    users,
    equipment,
    isAdmin,
    updateUser,
    removeRental,
    createRental,
}: UserInventoryProps) {
    const [editingUser, setEditingUser] = useState<User | null>(null);

    const [selectedUserId, setSelectedUserId] = useState('');
    const [selectedEquipmentId, setSelectedEquipmentId] = useState('');
    const [rentalDate, setRentalDate] = useState('');
    const [rentalMessage, setRentalMessage] = useState('');

    const {
        values,
        setFieldValue,
        errorMessage,
        setErrorMessage,
        resetForm,
    } = useFormInput({
        firstName: '',
        lastName: '',
        userEmail: '',
    });

    async function handleRemoveRental(
        userId: User['userId'],
        rentalId: number
    ) {
        try {
            await removeRental(userId, rentalId);
        } catch (error) {
            console.error('Unable to remove rental:', error);
        }
    }

    function handleEdit(user: User) {
        setEditingUser(user);
        setFieldValue('firstName', user.firstName);
        setFieldValue('lastName', user.lastName ?? '');
        setFieldValue('userEmail', user.userEmail);
        setErrorMessage('');
    }

    async function handleSave(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setErrorMessage('');

        if (!editingUser) return;

        if (values.firstName.trim().length < 3) {
            setErrorMessage('First name must be at least 3 characters.');
            return;
        }

        if (values.lastName.trim().length < 2) {
            setErrorMessage('Last name must be at least 2 characters.');
            return;
        }

        if (!values.userEmail.includes('@')) {
            setErrorMessage('Please enter a valid email address.');
            return;
        }

        const updatedUser: User = {
            ...editingUser,
            firstName: values.firstName.trim(),
            lastName: values.lastName.trim(),
            userEmail: values.userEmail.trim(),
        };

        try {
            await updateUser(updatedUser);
            setEditingUser(null);
            resetForm();
        } catch (error) {
            setErrorMessage(
                error instanceof Error
                    ? error.message
                    : 'Unable to update user.'
            );
        }
    }

    async function handleCreateRental(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setRentalMessage('');

        if (!selectedUserId || !selectedEquipmentId || !rentalDate) {
            setRentalMessage('Please complete all fields.');
            return;
        }

        try {
            await createRental(
                Number(selectedUserId),
                Number(selectedEquipmentId),
                rentalDate
            );

            setSelectedUserId('');
            setSelectedEquipmentId('');
            setRentalDate('');
            setRentalMessage('Rental assigned successfully!');
        } catch (error) {
            setRentalMessage(
                error instanceof Error ? error.message : 'Unable to assign rental.'
            );
        }
    }

    
    return (
        <section className="user-inventory">
            <h2>{isAdmin ? 'User Inventory' : 'My User Information'}</h2>

            {/* Admin-only form to assign equipment to a user */}
            {isAdmin && (
                <form onSubmit={handleCreateRental}>
                    <h3>Assign Equipment to User</h3>

                    <label htmlFor="rentalUser">Select User:</label>
                    <select
                        id="rentalUser"
                        value={selectedUserId}
                        onChange={(event) => setSelectedUserId(event.target.value)}
                        required
                    >
                        <option value="">Choose a user</option>
                        {users.map((user) => (
                            <option key={user.userId} value={user.userId}>
                                {user.firstName} {user.lastName} ({user.userEmail})
                            </option>
                        ))}
                    </select>

                    <label htmlFor="rentalEquipment">Select Equipment:</label>
                    <select
                        id="rentalEquipment"
                        value={selectedEquipmentId}
                        onChange={(event) => setSelectedEquipmentId(event.target.value)}
                        required
                    >
                        <option value="">Choose equipment</option>
                        {equipment.map((item) => (
                            <option key={item.id} value={item.id}>
                                {item.name}
                            </option>
                        ))}
                    </select>

                    <label htmlFor="rentalDate">Date Rented:</label>
                    <input
                        id="rentalDate"
                        type="date"
                        value={rentalDate}
                        onChange={(event) => setRentalDate(event.target.value)}
                        required
                    />

                    {rentalMessage && <p role="status">{rentalMessage}</p>}

                    <button type="submit">Assign Rental</button>
                </form>
            )}

            {!isAdmin && users.length > 0 && (
                <button type="button" onClick={() => handleEdit(users[0])}>
                    Edit Profile
                </button>
            )}

            {editingUser && !isAdmin && (
                <form onSubmit={handleSave}>
                    <h3>Edit Profile</h3>

                    <label htmlFor="editFirstName">First Name:</label>
                    <input
                        id="editFirstName"
                        value={values.firstName}
                        onChange={(event) =>
                            setFieldValue('firstName', event.target.value)
                        }
                        required
                    />

                    <label htmlFor="editLastName">Last Name:</label>
                    <input
                        id="editLastName"
                        value={values.lastName}
                        onChange={(event) =>
                            setFieldValue('lastName', event.target.value)
                        }
                        required
                    />

                    <label htmlFor="editEmail">Email:</label>
                    <input
                        id="editEmail"
                        type="email"
                        value={values.userEmail}
                        onChange={(event) =>
                            setFieldValue('userEmail', event.target.value)
                        }
                        required
                    />

                    {errorMessage && <p role="alert">{errorMessage}</p>}

                    <button type="submit">Save Changes</button>

                    <button
                        type="button"
                        onClick={() => {
                            setEditingUser(null);
                            resetForm();
                        }}
                    >
                        Cancel
                    </button>
                </form>
            )}

            <table>
                <thead>
                    <tr>
                        <th>User ID</th>
                        <th>First Name</th>
                        <th>Last Name</th>
                        <th>Email</th>
                        <th>Equipment ID</th>
                        <th>Date Rented</th>
                        <th>Date Returned</th>
                        <th>Status</th>
                        {isAdmin && <th>Action</th>}
                    </tr>
                </thead>

                <tbody>
                    {users.map((user) => (
                        user.rentals.length > 0 ? (
                            user.rentals.map((rental) => (
                                rental.items.length > 0 ? (
                                    rental.items.map((item) => (
                                        <tr key={`${rental.rentalId}-${item.equipmentId}`}>
                                            <td>{user.userId}</td>
                                            <td>{user.firstName}</td>
                                            <td>{user.lastName}</td>
                                            <td>{user.userEmail}</td>
                                            <td>{item.equipmentId}</td>
                                            <td>{rental.dateRented.split('T')[0]}</td>
                                            <td>{rental.dateReturned?.split('T')[0] ?? 'Not returned'}</td>
                                            <td>{rental.status}</td>
                                            {isAdmin && (
                                                <td>
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            handleRemoveRental(
                                                                user.userId,
                                                                rental.rentalId
                                                            )
                                                        }
                                                    >
                                                        Remove Rental
                                                    </button>
                                                </td>
                                            )}
                                        </tr>
                                    ))
                                ) : (
                                    <tr key={rental.rentalId}>
                                        <td>{user.userId}</td>
                                        <td>{user.firstName}</td>
                                        <td>{user.lastName}</td>
                                        <td>{user.userEmail}</td>
                                        <td>-</td>
                                        <td>{rental.dateRented.split('T')[0]}</td>
                                        <td>{rental.dateReturned?.split('T')[0] ?? 'Not returned'}</td>
                                        <td>{rental.status}</td>
                                        {isAdmin && (
                                            <td>
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        handleRemoveRental(
                                                            user.userId,
                                                            rental.rentalId
                                                        )
                                                    }
                                                >
                                                    Remove Rental
                                                </button>
                                            </td>
                                        )}
                                    </tr>
                                )
                            ))
                        ) : (
                            <tr key={user.userId}>
                                <td>{user.userId}</td>
                                <td>{user.firstName}</td>
                                <td>{user.lastName}</td>
                                <td>{user.userEmail}</td>
                                <td>-</td>
                                <td>-</td>
                                <td>-</td>
                                <td>No rentals</td>
                                {isAdmin && <td>-</td>}
                            </tr>
                        )
                    ))}
                </tbody>
            </table>
        </section>
    );

    }

export default UserInventory;

