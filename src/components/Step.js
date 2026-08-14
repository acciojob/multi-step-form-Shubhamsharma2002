import React from "react";

const Step = ({
  step,
  formData,
  handleInputChange,
  handleNext,
  handlePrev,
  handleSubmit,
}) => {
  return (
    <div className="step-container">
      {/* Step 1: First Name & Last Name */}
      {step === 1 && (
        <div className="step-content">
          <h2>Step 1: Customer Details</h2>
          <div>
            <label htmlFor="first_name">First Name:</label>
            <input
              type="text"
              id="first_name"
              name="first_name"
              value={formData.first_name}
              onChange={handleInputChange}
            />
          </div>
          <div>
            <label htmlFor="last_name">Last Name:</label>
            <input
              type="text"
              id="last_name"
              name="last_name"
              value={formData.last_name}
              onChange={handleInputChange}
            />
          </div>
        </div>
      )}

      {/* Step 2: Car Model & Car Price */}
      {step === 2 && (
        <div className="step-content">
          <h2>Step 2: Car Details</h2>
          <div>
            <label htmlFor="model">Car Model:</label>
            <input
              type="text"
              id="model"
              name="model"
              value={formData.model}
              onChange={handleInputChange}
            />
          </div>
          <div>
            <label htmlFor="car_price">Car Price:</label>
            <input
              type="text"
              id="car_price"
              name="car_price"
              value={formData.car_price}
              onChange={handleInputChange}
            />
          </div>
        </div>
      )}

      {/* Step 3: Card Information & Expiry Date */}
      {step === 3 && (
        <div className="step-content">
          <h2>Step 3: Payment Details</h2>
          <div>
            <label htmlFor="card_info">Card Information:</label>
            <input
              type="text"
              id="card_info"
              name="card_info"
              value={formData.card_info}
              onChange={handleInputChange}
            />
          </div>
          <div>
            <label htmlFor="expiry_date">Expiry Date:</label>
            <input
              type="text"
              id="expiry_date"
              name="expiry_date"
              value={formData.expiry_date}
              onChange={handleInputChange}
            />
          </div>
        </div>
      )}

      {/* Navigation Buttons */}
      <div className="navigation-buttons">
        {step > 1 && (
          <button type="button" id="previous" onClick={handlePrev}>
            Previous
          </button>
        )}

        {step < 3 && (
          <button type="button" id="next" onClick={handleNext}>
            Next
          </button>
        )}

        {step === 3 && (
          <button type="submit" id="submit" onClick={handleSubmit}>
            Submit
          </button>
        )}
      </div>
    </div>
  );
};

export default Step;