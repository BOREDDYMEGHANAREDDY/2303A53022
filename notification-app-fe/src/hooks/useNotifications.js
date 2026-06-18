import { useState, useEffect } from "react";
import { getNotifications } from "../api/notifications";

function useNotifications() {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    async function loadNotifications() {
      const data = await getNotifications();
      setNotifications(data);
    }

    loadNotifications();
  }, []);

  return notifications;
}

export default useNotifications;