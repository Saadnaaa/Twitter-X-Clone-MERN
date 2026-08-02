import { useAuth } from "../hooks/useAuth.js";

function HomePage() {
  const { authUser } = useAuth();
  return (
    <div className="min-h-screen bg-black text-white flex justify-center items-center">
      <h1 className="text-4xl font-bold">Welcome to X Clone 🚀</h1>
      <h1>
        {authUser?.fullname}- {authUser?.username}
      </h1>
    </div>
  );
}

export default HomePage;
