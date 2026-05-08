export default function Home(){
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 via-white to-blue-100 px-4">
      <h1 className="text-5xl font-extrabold text-blue-700 text-center">
                🌤️ weather Dashboard
      </h1>
      <p className="mt-4 text-gray-600 text-center max-w-md">
        Multi-user Weather dashboard application with favorites
      </p>
         <div className="mt-8 flex flex-col sm:flex-row  gap-4">
          <a href="/login" className="px-6 py-3 bg-blue-600 text-white rounded-xl shadow-md hover:bg-blue-700 hover:scale-105 transition">
          Login
          </a>
          
          <a href="/register" className="px-6 py-3 bg-gray-900 text-white rounded-xl shadow-md hover:bg-gray-800 hover:scale-105 transition">
               Register
          </a>
         </div>

         <p className="mt-10 text-sm text-gray-400">
            Build with Next.js and Tailwind css
         </p>
    </main>
  );
}
