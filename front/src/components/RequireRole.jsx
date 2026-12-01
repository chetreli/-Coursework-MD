
export default function RequireRole({ children, role }) {
  const userRole = localStorage.getItem("role");

  if (userRole !== role) {
    return <div style={{ padding: 40, textAlign: "center" }}>
      <h2>Доступ запрещён</h2>
      <p>У вас нет прав для просмотра этой страницы.</p>
    </div>;
  }

  return children;
}
