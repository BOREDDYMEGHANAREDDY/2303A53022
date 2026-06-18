export async function getNotifications() {
  try {
    const response = await fetch(
      "http://4.224.186.213/evaluation-service/notifications",
      {
        headers: {
          Authorization: 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJib3JlZGR5bWVnaGFuYXJlZGR5QGdtYWlsLmNvbSIsImV4cCI6MTc4MTc3MDQyOCwiaWF0IjoxNzgxNzY5NTI4LCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiNjFmYzZhNGQtOTM4ZS00ZDAzLWE0NmUtNDZjNzRlYTU2OWQwIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoiYm9yZWRkeSBtZWdoYW5hIHJlZGR5Iiwic3ViIjoiYmE4YzQ4ZGUtNDM1MS00YmNkLWFjNTItOGQ1MWE5NDc1MTg2In0sImVtYWlsIjoiYm9yZWRkeW1lZ2hhbmFyZWRkeUBnbWFpbC5jb20iLCJuYW1lIjoiYm9yZWRkeSBtZWdoYW5hIHJlZGR5Iiwicm9sbE5vIjoiMjMwM2E1MzAyMiIsImFjY2Vzc0NvZGUiOiJiRHJlQXEiLCJjbGllbnRJRCI6ImJhOGM0OGRlLTQzNTEtNGJjZC1hYzUyLThkNTFhOTQ3NTE4NiIsImNsaWVudFNlY3JldCI6IkphYXlZeGp2Vm1aa0tNUkQifQ.-f3R32qFSllbXnHYn9NGLnWeS9WroJE2haNd6ul2-qM',
          "Content-Type": "application/json",
        },
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    const data = await response.json();

    console.log("Notifications Response:", data);

    return data.notifications || [];
  } catch (error) {
    console.error("Error fetching notifications:", error);
    return [];
  }
}