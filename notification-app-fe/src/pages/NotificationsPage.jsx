import { useState } from "react";
import useNotifications from "../hooks/useNotifications";
import NotificationFilter from "../components/NotificationFilter";

function NotificationsPage() {
  const notifications = useNotifications();
  const [selectedType, setSelectedType] = useState("");

  const priority = {
    Placement: 3,
    Result: 2,
    Event: 1,
  };

  const top10Notifications = [...notifications]
    .sort((a, b) => {
      const priorityDiff =
        (priority[b.Type] || 0) - (priority[a.Type] || 0);

      if (priorityDiff !== 0) {
        return priorityDiff;
      }

      return new Date(b.Timestamp) - new Date(a.Timestamp);
    })
    .slice(0, 10);

  const filteredNotifications =
    selectedType === ""
      ? top10Notifications
      : top10Notifications.filter(
          (item) => item.Type === selectedType
        );

  return (
    <div style={{ padding: "20px" }}>
      <h1>Top 10 Priority Notifications</h1>

      <NotificationFilter
        selectedType={selectedType}
        setSelectedType={setSelectedType}
      />

      {notifications.length === 0 ? (
        <p>Loading notifications...</p>
      ) : filteredNotifications.length === 0 ? (
        <p>No notifications found</p>
      ) : (
        filteredNotifications.map((item) => (
          <div
            key={item.ID}
            style={{
              border: "1px solid #ddd",
              borderRadius: "8px",
              padding: "12px",
              margin: "10px 0",
              backgroundColor: "#f9f9f9",
            }}
          >
            <h3>{item.Type}</h3>
            <p>{item.Message}</p>
            <small>{item.Timestamp}</small>
          </div>
        ))
      )}
    </div>
  );
}

export default NotificationsPage;