import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import Forms from './pages/Forms.jsx'
import NotFound from './pages/NotFound.jsx'
import Records from './pages/Records.jsx'
import RequireRole from './auth/RequireRole.jsx'

import CustomerLogin from './login/CustomerLogin.jsx'
import SellerLogin from './login/SellerLogin.jsx'
import AdminLogin from './login/AdminLogin.jsx'

import PostTask from './forms/PostTask.jsx'
import UpdateTask from './forms/UpdateTask.jsx'
import CancelTask from './forms/CancelTask.jsx'
import AddService from './forms/AddService.jsx'
import EditService from './forms/EditService.jsx'
import RemoveService from './forms/RemoveService.jsx'
import AddCategory from './forms/AddCategory.jsx'
import EditProviderStatus from './forms/EditProviderStatus.jsx'
import RemoveUser from './forms/RemoveUser.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />

        {/* Login pages */}
        <Route path="login" element={<Login />} />
        <Route path="login/customer" element={<CustomerLogin />} />
        <Route path="login/seller" element={<SellerLogin />} />
        <Route path="login/admin" element={<AdminLogin />} />

        {/* Forms list for whoever is logged in */}
        <Route path="forms" element={<Forms />} />
        <Route path="records" element={<Records />} />

        {/* Each group of forms is only reachable by its own role */}
        <Route element={<RequireRole role="customer" />}>
          <Route path="forms/postTask" element={<PostTask />} />
          <Route path="forms/updateTask" element={<UpdateTask />} />
          <Route path="forms/cancelTask" element={<CancelTask />} />
        </Route>

        <Route element={<RequireRole role="seller" />}>
          <Route path="forms/addService" element={<AddService />} />
          <Route path="forms/editService" element={<EditService />} />
          <Route path="forms/removeService" element={<RemoveService />} />
        </Route>

        <Route element={<RequireRole role="admin" />}>
          <Route path="forms/addCategory" element={<AddCategory />} />
          <Route path="forms/editProviderStatus" element={<EditProviderStatus />} />
          <Route path="forms/removeUser" element={<RemoveUser />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
