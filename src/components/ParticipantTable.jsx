import React from "react";

function ParticipantTable({
  participants,
  workshopOptions,
  searchTerm,
  setSearchTerm,
  filterWorkshop,
  setFilterWorkshop,
  onEdit,
  onDelete,
}) {
  return (
    <div className="card table-card">
      <div className="table-header">
        <h2>Registered Participants</h2>

        <div className="table-controls">
          <input
            type="text"
            placeholder="Search by name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <select
            value={filterWorkshop}
            onChange={(e) => setFilterWorkshop(e.target.value)}
          >
            <option value="">All Workshops</option>
            {workshopOptions.map((workshop, index) => (
              <option key={index} value={workshop}>
                {workshop}
              </option>
            ))}
          </select>
        </div>
      </div>

      {participants.length === 0 ? (
        <p className="empty-text">No matching participants found.</p>
      ) : (
        <div className="table-responsive">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Workshop</th>
                <th>Registered At</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {participants.map((participant) => (
                <tr key={participant.id}>
                  <td>{participant.name}</td>
                  <td>{participant.email}</td>
                  <td>{participant.phone}</td>
                  <td>{participant.workshop}</td>
                  <td>{participant.registeredAt}</td>
                  <td className="action-buttons">
                    <button
                      className="edit-btn"
                      onClick={() => onEdit(participant)}
                    >
                      Edit
                    </button>
                    <button
                      className="delete-btn"
                      onClick={() => onDelete(participant.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default ParticipantTable;