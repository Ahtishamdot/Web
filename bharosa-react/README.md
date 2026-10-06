# Bharosa (React + Vite)

Landing page plus demo CRUD forms and view tables for the three stakeholders.
No login and no backend: forms do nothing on submit and tables hold dummy rows.

```
npm install
npm run dev
```

## Stakeholders
| Stakeholder      | Create        | Update          | Delete          | View table      |
|------------------|---------------|-----------------|-----------------|-----------------|
| Customer         | PostTask      | UpdateTask      | CancelTask      | MyTasksTable    |
| Service provider | AddService    | EditService     | RemoveService   | MyServicesTable |
| Admin            | AddCategory   | EditProviderStatus | RemoveUser   | UsersTable      |

Forms live in `src/forms/`, tables in `src/tables/`. Every one is imported in `src/App.jsx`;
comment out any `<Component />` line there to hide it.
