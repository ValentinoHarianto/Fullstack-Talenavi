import { useState } from "react";
import bgImage from "../assets/Talenavi.png";
import logoImage from "../assets/image.png";

function LoginPage() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const validateEmail = (email) => {
    const r = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return r.test(email);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};

    if (!formData.email) {
      newErrors.email = "Email harus diisi";
    } else if (!validateEmail(formData.email)) {
      newErrors.email = "Format email tidak valid";
    }

    if (!formData.password) {
      newErrors.password = "Password harus diisi";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password minimal 6 karakter";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsLoading(true);
    
    setTimeout(() => {
      try {
        const loginData = {
          email: formData.email,
          loginAt: new Date().toISOString()
        };
        
        const existingData = JSON.parse(localStorage.getItem('loginHistory') || '[]');
        
        existingData.push(loginData);
        
        localStorage.setItem('loginHistory', JSON.stringify(existingData));
        console.log("Data tersimpan ke localStorage:", existingData);
        console.log("Total login history:", existingData.length);
        
        alert("Login berhasil!");
        
        setIsLoading(false);
      } catch (error) {
        console.error("Error menyimpan ke localStorage:", error);
        setIsLoading(false);
      }
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="hidden lg:flex min-h-screen items-center justify-center p-8">
        <div className="w-full max-w-7xl bg-white rounded-3xl shadow-2xl overflow-hidden flex">
          <div 
            className="w-1/2 bg-cover bg-center relative"
            style={{ backgroundImage: `url('${bgImage}')` }}
          >
            <div className="absolute inset-0 bg-black/10"></div>
          </div>
          <div className="w-1/2 flex items-center justify-center p-12">
            <div className="w-full max-w-md">
              <div className="flex justify-center mb-8">
                <div className="w-24 h-24 bg-white rounded-xl shadow-lg flex items-center justify-center p-3">
                  <img 
                    src={logoImage} 
                    alt="Logo" 
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>

              <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">
                Selamat Datang Kembali!
              </h1>
              <p className="text-center text-gray-500 text-sm mb-8">
                Masuk untuk melanjutkan
              </p>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className={`
                      w-full px-4 py-3.5 rounded-lg border-2 
                      transition-all duration-200
                      focus:outline-none focus:ring-2
                      ${
                        errors.email
                          ? "border-red-500 bg-red-50 focus:ring-red-200"
                          : "border-gray-300 focus:border-orange-500 focus:ring-orange-200"
                      }
                    `}
                  />
                  {errors.email && (
                    <p className="text-red-500 text-sm mt-2 flex items-center gap-1">
                      <span>⚠️</span>
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Password
                  </label>
                  <input
                    name="password"
                    type="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    className={`
                      w-full px-4 py-3.5 rounded-lg border-2 
                      transition-all duration-200
                      focus:outline-none focus:ring-2
                      ${
                        errors.password
                          ? "border-red-500 bg-red-50 focus:ring-red-200"
                          : "border-gray-300 focus:border-orange-500 focus:ring-orange-200"
                      }
                    `}
                  />
                  {errors.password && (
                    <p className="text-red-500 text-sm mt-2 flex items-center gap-1">
                      <span>⚠️</span>
                      {errors.password}
                    </p>
                  )}

                  <div className="text-right mt-3">
                    <button
                      type="button"
                      className="text-sm text-gray-600 hover:text-orange-600 hover:underline transition-colors"
                    >
                      Lupa Password?
                    </button>
                  </div>
                </div>

                <button
                  onClick={handleSubmit}
                  disabled={isLoading}
                  className="
                    w-full bg-orange-600 hover:bg-orange-700 
                    text-white font-bold py-4 rounded-lg 
                    transition-all duration-200
                    disabled:opacity-50 disabled:cursor-not-allowed
                    shadow-lg hover:shadow-xl
                    transform hover:scale-[1.02]
                  "
                >
                  {isLoading ? (
                    <span className="flex items-center justify-center gap-2">
                      <span className="animate-spin">⏳</span>
                      Loading...
                    </span>
                  ) : (
                    "Sign In"
                  )}
                </button>
              </div>

              <p className="text-center text-sm text-gray-600 mt-8">
                Belum punya akun?{" "}
                <button
                  type="button"
                  className="text-blue-600 hover:text-blue-700 hover:underline font-semibold transition-colors"
                >
                  Daftar di sini
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="lg:hidden min-h-screen relative">
        <div
          className="fixed inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${bgImage}')` }}
        >
          <div className="absolute inset-0 bg-black/50"></div>
        </div>

        <div className="fixed top-8 left-0 right-0 z-10 text-center text-white px-6">
          <h1 className="text-2xl font-bold drop-shadow-2xl">
            "One Spirit, One Freedom!"
          </h1>
        </div>

        <div className="relative min-h-screen flex items-center justify-center py-12 px-6">
          <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 relative z-20">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-white rounded-xl shadow-2xl drop-shadow-xl flex items-center justify-center p-3">
                <img 
                  src={logoImage} 
                  alt="Logo" 
                  className="w-full h-full object-contain"
                />
              </div>
            </div>

            <h1 className="text-2xl font-bold text-center text-gray-800 mb-2">
              Selamat Datang Kembali!
            </h1>
            <p className="text-center text-gray-500 text-sm mb-8">
              Masuk untuk melanjutkan
            </p>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Email
                </label>
                <input
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className={`
                    w-full px-4 py-3.5 rounded-lg border-2 
                    transition-all duration-200
                    focus:outline-none focus:ring-2
                    ${
                      errors.email
                        ? "border-red-500 bg-red-50 focus:ring-red-200"
                        : "border-gray-300 focus:border-orange-500 focus:ring-orange-200"
                    }
                  `}
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-2 flex items-center gap-1">
                    <span>⚠️</span>
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Password
                </label>
                <input
                  name="password"
                  type="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  className={`
                    w-full px-4 py-3.5 rounded-lg border-2 
                    transition-all duration-200
                    focus:outline-none focus:ring-2
                    ${
                      errors.password
                        ? "border-red-500 bg-red-50 focus:ring-red-200"
                        : "border-gray-300 focus:border-orange-500 focus:ring-orange-200"
                    }
                  `}
                />
                {errors.password && (
                  <p className="text-red-500 text-sm mt-2 flex items-center gap-1">
                    <span>⚠️</span>
                    {errors.password}
                  </p>
                )}

                <div className="text-right mt-3">
                  <button
                    type="button"
                    className="text-sm text-gray-600 hover:text-orange-600 hover:underline transition-colors"
                  >
                    Lupa Password?
                  </button>
                </div>
              </div>

              <button
                onClick={handleSubmit}
                disabled={isLoading}
                className="
                  w-full bg-orange-600 hover:bg-orange-700 
                  text-white font-bold py-4 rounded-lg 
                  transition-all duration-200
                  disabled:opacity-50 disabled:cursor-not-allowed
                  shadow-lg hover:shadow-xl
                  transform hover:scale-[1.02]
                "
              >
                {isLoading ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="animate-spin">⏳</span>
                    Loading...
                  </span>
                ) : (
                  "Sign In"
                )}
              </button>
            </div>

            <p className="text-center text-sm text-gray-600 mt-8">
              Belum punya akun?{" "}
              <button
                type="button"
                className="text-blue-600 hover:text-blue-700 hover:underline font-semibold transition-colors"
              >
                Daftar di sini
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;