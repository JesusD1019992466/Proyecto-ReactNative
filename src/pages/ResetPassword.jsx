import React, { useState, useEffect } from "react";
import { useLocation, Link, useNavigate } from "react-router-dom";
import logo from "../assets/find-rate-logo.png";

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

const ResetPassword = () => {
  const query = useQuery();
  const token = query.get("token");
  const navigate = useNavigate();

  const [nuevaPassword, setNuevaPassword] = useState("");
  const [error, setError] = useState("");
  const [exito, setExito] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (!token) setError("Token no proporcionado en la URL");
  }, [token]);

  const handleChange = (e) => {
    setNuevaPassword(e.target.value);
    if (error) setError(""); // Limpiar error al escribir
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!token) {
      setError("Token inválido o expirado.");
      return;
    }

    if (!nuevaPassword) {
      setError("Ingresa la nueva contraseña");
      return;
    }

    if (nuevaPassword.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres");
      return;
    }

    setError("");
    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, nuevaPassword }),
      });

      const data = await response.json();

      if (response.ok) {
        setExito(data.message);
        setTimeout(() => navigate("/login"), 2000);
      } else {
        setError(data.message || "Error al restablecer contraseña");
      }
    } catch {
      setError("No se pudo conectar con el servidor");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-100 via-purple-100 to-yellow-100 font-[Poppins] px-4">
      <div className="bg-white/80 backdrop-blur-sm p-8 rounded-3xl shadow-xl w-full max-w-md text-center border border-purple-200">
        <img src={logo} alt="Find & Rate" className="mx-auto mb-4 w-32" />
        <h2 className="text-xl font-bold text-gray-700 mb-2">Restablecer Contraseña</h2>
        <p className="text-sm text-gray-600 mb-6">Ingresa tu nueva contraseña</p>
        <form onSubmit={handleSubmit} className="space-y-4 text-left">
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Nueva contraseña"
              value={nuevaPassword}
              onChange={handleChange}
              autoFocus
              className={`w-full px-4 py-2 border-2 rounded-full focus:outline-none focus:ring-2 placeholder:text-gray-400 ${
                error ? "border-red-500 focus:ring-red-400" : "border-purple-300 focus:ring-orange-300"
              }`}
              minLength={6}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-purple-600 hover:text-purple-900"
              tabIndex={-1}
            >
              {showPassword ? "Ocultar" : "Mostrar"}
            </button>
          </div>
          {error && <p className="text-red-500 text-sm">{error}</p>}
          {exito && <p className="text-green-600 text-sm">{exito}</p>}
          <button
            type="submit"
            disabled={loading || !token}
            className="w-full bg-gradient-to-r from-orange-400 to-fuchsia-500 text-white font-semibold py-2 rounded-full shadow-md hover:brightness-110 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Procesando..." : "Restablecer Contraseña"}
          </button>
        </form>
        <Link to="/login" className="mt-4 inline-block text-sm text-black hover:underline">
          ← Volver al inicio Sesión
        </Link>
      </div>
    </div>
  );
};

export default ResetPassword;
