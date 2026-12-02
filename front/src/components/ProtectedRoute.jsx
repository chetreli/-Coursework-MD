
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({
  children,
  requiredRole
}) {
  // Получаем данные авторизации
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  // Если пользователь не вошёл в систему
  if (!token) {
    return <Navigate to="/" replace />;
  }

  // Если у пользователя нет нужной роли
  if (requiredRole && role !== requiredRole) {
    return <Navigate to="/" replace />;
  }

  // Если проверки пройдены — показываем страницу
  return children;
}
