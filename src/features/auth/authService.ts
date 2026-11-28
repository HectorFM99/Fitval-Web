// Login real contra la API de NestJS (POST /auth/login)
// Devuelve el token JWT (accessToken): el usuario se pide después con GET /auth/me
export async function login(email: string, password: string): Promise<string> {
  const response = await fetch(`${import.meta.env.VITE_API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  if (!response.ok) {
    if (response.status === 401) {
      throw new Error("Correo o contraseña incorrectos.");
    }
    const data = await response.json().catch(() => null);
    throw new Error(data?.message ?? `Error ${response.status}`);
  }

  const { accessToken }: { accessToken: string } = await response.json();
  return accessToken;
}
