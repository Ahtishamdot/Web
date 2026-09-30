# Bharosa landing page (React + Vite)

## Run
```bash
npm install
npm run dev      # http://localhost:5501
```

## Build
```bash
npm run build    # output in dist/
npm run preview
```

Content (categories, FAQs, testimonials, etc.) lives in `src/data.js`.
The waitlist form submit handler is in `src/components/WaitlistModal.jsx` — hook up your backend there.

## Stakeholder forms
`src/formsConfig.js` defines 3 stakeholders × 3 forms (Households, Service providers, Admin).
Add or edit fields there — `DynamicForm.jsx` renders them. Submissions currently log to the console;
replace the `TODO` in `DynamicForm.jsx` with your API call.
