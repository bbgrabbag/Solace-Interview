# Summary
## Current Changes
- Set up dev container for consistent local development across operating systems
- Implemented backend pagination (performance)
- Moved filter logic into backend query (performance)
- Componentized Table Component into resusable and customizeable pieces of logic
- Minor UI changes for style improvements

## Features to Consider
### Performance
- Implement throttling on the search input to prevent potentially spamming the server with unnecessary calls
- Filter/sort on columns
- Caching API responses (Nextjs might do this by default)

### Security
- Add authentication and authorization to endpoints using JWT tokens and cookies. Granular permission structure for specific users

### Design/UI
- Account for responsive screen sizes, accomodate user experience
- Implement a structured design system in tailwind to add consistency and flexibility in how page layouts are constructed. Add core primitive tokens such as typography, color scheme, spacing, etc. Include component tokens and widgets as well. 
- Implement core component library based on above design system (buttons, links, dropdowns, etc)
- Implement storybook for developing and testing components in isolation

### Quality
- Implement unit/integration tests across the board on critical components and endpoints
- CI/CD workflow for automating deployment and testing pipeline