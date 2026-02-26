// fallhistory.jsx
import "./fallhistory.css";

function FallHistory() {
  return (
    <section className="fh-section">
      <h2 className="fh-title">Fall History</h2>

      <div className="fh-table-wrapper">
        <table className="fh-table">
          <thead>
            <tr className="table-row">
              <th>Location</th>
              <th>Camera</th>
              <th>Timestamp</th>
              <th>Duration</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>Building A - Floor 2, Room 204</td>
              <td className="mono">CAM-A2-04</td>
              <td>2025-10-05 10:24:15</td>
              <td>45s</td>
              <td>
                <span className="fh-status active">Active</span>
              </td>
              <td className="fh-actions">
                <button>👁</button>
                <button>📹</button>
                <button>⬇</button>
              </td>
            </tr>

            <tr>
              <td>Building B - Floor 1, Hallway</td>
              <td className="mono">CAM-B1-02</td>
              <td>2025-10-05 10:09:42</td>
              <td>38s</td>
              <td>
                <span className="fh-status resolved">Resolved</span>
              </td>
              <td className="fh-actions">
                <button>👁</button>
                <button>📹</button>
                <button>⬇</button>
              </td>
            </tr>

            <tr>
              <td>Building A - Floor 3, Room 312</td>
              <td className="mono">CAM-A3-12</td>
              <td>2025-10-05 09:15:28</td>
              <td>52s</td>
              <td>
                <span className="fh-status resolved">Resolved</span>
              </td>
              <td className="fh-actions">
                <button>👁</button>
                <button>📹</button>
                <button>⬇</button>
              </td>
            </tr>

            <tr>
              <td>Building C - Floor 1, Entrance</td>
              <td className="mono">CAM-C1-01</td>
              <td>2025-10-05 08:42:11</td>
              <td>41s</td>
              <td>
                <span className="fh-status resolved">Resolved</span>
              </td>
              <td className="fh-actions">
                <button>👁</button>
                <button>📹</button>
                <button>⬇</button>
              </td>
            </tr>

            <tr>
              <td>Building B - Floor 2, Room 215</td>
              <td className="mono">CAM-B2-15</td>
              <td>2025-10-05 07:58:33</td>
              <td>47s</td>
              <td>
                <span className="fh-status resolved">Resolved</span>
              </td>
              <td className="fh-actions">
                <button>👁</button>
                <button>📹</button>
                <button>⬇</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default FallHistory;
