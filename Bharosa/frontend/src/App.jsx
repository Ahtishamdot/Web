import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Problem from './components/Problem.jsx'
import HowItWorks from './components/HowItWorks.jsx'
import Categories from './components/Categories.jsx'
import Safety from './components/Safety.jsx'
import BothSides from './components/BothSides.jsx'
import Testimonials from './components/Testimonials.jsx'
import FAQ from './components/FAQ.jsx'
import BottomCTA from './components/BottomCTA.jsx'
import Footer from './components/Footer.jsx'

// Customer
import PostTask from './forms/PostTask.jsx'
import UpdateTask from './forms/UpdateTask.jsx'
import CancelTask from './forms/CancelTask.jsx'
import MyTasksTable from './tables/MyTasksTable.jsx'

// Service provider
import AddService from './forms/AddService.jsx'
import EditService from './forms/EditService.jsx'
import RemoveService from './forms/RemoveService.jsx'
import MyServicesTable from './tables/MyServicesTable.jsx'

// Admin
import AddCategory from './forms/AddCategory.jsx'
import EditProviderStatus from './forms/EditProviderStatus.jsx'
import RemoveUser from './forms/RemoveUser.jsx'
import UsersTable from './tables/UsersTable.jsx'

export default function App() {
  return (
    <div className="bg-light text-dark">
      <Header />

      <Hero />
      <Problem />
      <HowItWorks />
      <Categories />
      <Safety />
      <BothSides />
      <Testimonials />
      <FAQ />
      <BottomCTA />

      <div className="container my-3">
        <div className="alert alert-info mb-0" role="note">
          Demo project: submissions are checked by frontend and backend rules. Data is kept in memory
          and resets when the backend restarts. There are no user accounts or access controls yet.
        </div>
      </div>

      {/* Customer */}
      <div id="customer">
        <PostTask />
        <UpdateTask />
        <CancelTask />
        <MyTasksTable />
      </div>

      {/* Service provider */}
      <div id="provider">
        <AddService />
        <EditService />
        <RemoveService />
        <MyServicesTable />
      </div>

      {/* Admin */}
      <div id="admin">
        <AddCategory />
        <EditProviderStatus />
        <RemoveUser />
        <UsersTable />
      </div>

      <Footer />
    </div>
  )
}
