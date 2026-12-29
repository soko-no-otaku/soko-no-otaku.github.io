import React from "react";

const Profile: React.FC = () => {
  return (
    <div className="profile-container" style={{ marginBottom: "1rem" }}>
      <div
        className="profile-box"
        style={{
          border: "var(--border-width) solid var(--color-white)",
          padding: "1.5rem",
          marginBottom: "1rem",
          display: "flex",
          flexDirection: "column",
          gap: "1rem",
        }}
      >
        <div
          className="profile-header"
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderBottom: "2px dashed var(--color-gray)",
            paddingBottom: "0.6rem",
          }}
        >
          <span>
            NAME: <span className="profile-name">soko-no-otaku</span>
          </span>
        </div>

        <div
          className="profile-stats"
          style={{ display: "flex", gap: "2rem", alignItems: "center" }}
        >
          <div
            className="profile-avatar"
            style={{
              width: "80px",
              height: "80px",
              display: "grid",
              placeItems: "center",
              flexShrink: 0,
            }}
          >
            <img
              src="https://github.com/soko-no-otaku.png"
              className="avatar"
              alt="soko-no-otaku's avatar"
            />
          </div>

          <div
            className="profile-info"
            style={{ flex: 1, fontSize: "0.8rem", lineHeight: "2" }}
          >
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span>LV:</span>
              <span>30+</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span>JOB:</span>
              <span>ENGINEER</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
