import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import Dashboard from './pages/Dashboard.jsx'
import NotFound from './pages/NotFound.jsx'
import RoleGuard from './auth/RoleGuard.jsx'
import LoginModal from './auth/LoginModal.jsx'
import { ROUTE_ROLES } from './auth/roles.js'

import PostTask from './forms/PostTask.jsx'
import UpdateTask from './forms/UpdateTask.jsx'
import CancelTask from './forms/CancelTask.jsx'
import MyTasksTable from './tables/MyTasksTable.jsx'
import AddService from './forms/AddService.jsx'
import EditService from './forms/EditService.jsx'
import RemoveService from './forms/RemoveService.jsx'
import MyServicesTable from './tables/MyServicesTable.jsx'
import AddCategory from './forms/AddCategory.jsx'
import EditProviderStatus from './forms/EditProviderStatus.jsx'
import RemoveUser from './forms/RemoveUser.jsx'
import UsersTable from './tables/UsersTable.jsx'

const pages = {
  '/forms/post-task': PostTask,
  '/forms/update-task': UpdateTask,
  '/forms/cancel-task': CancelTask,
  '/tables/my-tasks': MyTasksTable,
  '/forms/add-service': AddService,
  '/forms/edit-service': EditService,
  '/forms/remove-service': RemoveService,
  '/tables/my-services': MyServicesTable,
  '/forms/add-category': AddCategory,
  '/forms/edit-provider-status': EditProviderStatus,
  '/forms/remove-user': RemoveUser,
  '/tables/users': UsersTable,
}

export default function App() {
  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="dashboard" element={<Dashboard />} />
          {Object.entries(pages).map(([path, Page]) => (
            <Route key={path} path={path} element={<RoleGuard requiredRole={ROUTE_ROLES[path]}><Page /></RoleGuard>} />
          ))}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
      <LoginModal />
    </>
  )
}
