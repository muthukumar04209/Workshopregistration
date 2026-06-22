import React from "react";

function RegistrationForm({
  formData,
  handleChange,
  handleSubmit,
  isEditMode,
  workshopOptions,
  message,
  messageType,
  resetForm,
}) {
  return (
    <div className="card form-card">
      <h2>{isEditMode ? "Edit Participant" : "Register for Workshop"}</h2>

      {message && (
        <div className={`alert ${messageType}`}>
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Full Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter participant name"
          />
        </div>

        <div className="form-group">
          <label>Email Address</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter participant email"
          />
        </div>

        <div className="form-group">
          <label>Phone Number</label>
          <input
            type="text"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Enter phone number"
          />
        </div>

        <div className="form-group">
          <label>Select Workshop</label>
          <select
            name="workshop"
            value={formData.workshop}
            onChange={handleChange}
          >
            <option value="">-- Choose Workshop --</option>
            {workshopOptions.map((workshop, index) => (
              <option key={index} value={workshop}>
                {workshop}
              </option>
            ))}
          </select>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-primary">
            {isEditMode ? "Update Participant" : "Register Now"}
          </button>

          {isEditMode && (
            <button type="button" className="btn-secondary" onClick={resetForm}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default RegistrationForm;