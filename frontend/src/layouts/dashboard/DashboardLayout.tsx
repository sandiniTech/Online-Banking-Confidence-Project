
import { NavLink, Outlet, useNavigate } from 'react-router-dom'

function DashboardLayout() {
  const navigate = useNavigate()

  const navigation = [
    { name: 'Dashboard', path: '/admin/dashboard' },
    { name: 'Data Collection', path: '/admin/data-collection' },
    { name: 'Prediction', path: '/admin/prediction' },
    { name: 'Analytics', path: '/admin/analytics' },
  ]

  const handleLogout = () => {
    navigate('/admin/login', { replace: true })
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">

      {/* Sidebar / Mobile Navigation */}
      <aside className="w-full md:w-64 md:min-h-screen bg-slate-900 text-white p-4 md:p-6 shrink-0 flex flex-col">

        {/* Branding */}
        <div className="mb-5 md:mb-10">
          <h1 className="text-xl font-bold">
            Online Banking
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Confidence System
          </p>
        </div>

        {/* Main Navigation */}
        <nav className="grid grid-cols-2 gap-2 md:grid-cols-1 md:space-y-2">
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `block px-3 py-3 md:px-4 rounded-lg transition-colors text-sm md:text-base ${
                  isActive
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-300 hover:bg-slate-800'
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </nav>

        {/* Additional Navigation */}
        <div className="mt-6 md:mt-auto md:pt-8 border-t border-slate-700">

          <NavLink
            to="/"
            className="block px-3 py-3 md:px-4 rounded-lg text-sm md:text-base text-slate-300 hover:bg-slate-800 transition-colors"
          >
            ← Back to Welcome Page
          </NavLink>

          <button
            type="button"
            onClick={handleLogout}
            className="w-full text-left px-3 py-3 md:px-4 rounded-lg text-sm md:text-base text-red-300 hover:bg-slate-800 transition-colors"
          >
            ↪ Log Out
          </button>

        </div>

      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 p-4 sm:p-6 md:p-8">

        <header className="mb-6 md:mb-8">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
            Online Banking Confidence System
          </h2>
          <p className="text-slate-500 mt-1 text-sm sm:text-base">
            Banking Task Confidence and Performance Analysis
          </p>
        </header>

        <Outlet />

      </main>

    </div>
  )
}

export default DashboardLayout
