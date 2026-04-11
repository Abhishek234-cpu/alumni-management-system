import React from "react";

const Donations = () => {
  return (
    <div className="container mt-5">
      <h2>Donations</h2>
      <p>Support our alumni initiatives and community programs.</p>

      <div className="card p-4 mt-4">
        <h4>Make a Donation</h4>

        <form>
          <div className="form-group mb-3">
            <label>Donation Amount</label>
            <input
              type="number"
              className="form-control"
              placeholder="Enter amount"
            />
          </div>

          <div className="form-group mb-3">
            <label>Purpose</label>
            <select className="form-control">
              <option>Scholarship Fund</option>
              <option>Campus Development</option>
              <option>Student Support</option>
            </select>
          </div>

          <button className="btn btn-primary">Donate</button>
        </form>
      </div>
    </div>
  );
};

export default Donations;