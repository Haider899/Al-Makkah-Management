# Contributing to Al Makkah Motors

Thank you for your interest in contributing to Al Makkah Motors! This guide will help you get started.

---

## Table of Contents

1. [Code of Conduct](#code-of-conduct)
2. [Getting Started](#getting-started)
3. [Development Workflow](#development-workflow)
4. [Coding Standards](#coding-standards)
5. [Commit Guidelines](#commit-guidelines)
6. [Pull Request Process](#pull-request-process)
7. [Testing](#testing)
8. [Documentation](#documentation)

---

## Code of Conduct

- Be respectful and inclusive
- Provide constructive feedback
- Report issues professionally
- Respect intellectual property
- No harassment or discrimination

---

## Getting Started

### 1. Fork the Repository
```bash
# Go to GitHub repository
# Click "Fork" button
# Clone your fork
git clone https://github.com/YOUR-USERNAME/Al-Makkah-Management.git
cd Al-Makkah-Management
```

### 2. Add Upstream Remote
```bash
# Add original repository as upstream
git remote add upstream https://github.com/Haider899/Al-Makkah-Management.git

# Verify remotes
git remote -v
```

### 3. Create Development Branch
```bash
# Update main branch
git checkout main
git pull upstream main

# Create feature branch
git checkout -b feature/your-feature-name
```

### 4. Install Dependencies
```bash
pnpm install
```

### 5. Start Development
```bash
pnpm dev
```

---

## Development Workflow

### 1. Create Feature Branch
```bash
# Branch naming convention: feature/feature-name, bugfix/bug-name, docs/doc-name
git checkout -b feature/add-vehicle-export
```

### 2. Make Changes
- Write code following coding standards
- Write tests for new features
- Update documentation
- Keep commits atomic and logical

### 3. Test Your Changes
```bash
# Run all tests
pnpm test

# Run specific test
pnpm test -- vehicle.test.ts

# Type check
pnpm check

# Format code
pnpm format
```

### 4. Commit Changes
```bash
# Stage changes
git add .

# Commit with descriptive message
git commit -m "feat: add vehicle export functionality"
```

### 5. Push to Your Fork
```bash
git push origin feature/add-vehicle-export
```

### 6. Create Pull Request
- Go to GitHub
- Click "Compare & pull request"
- Fill in PR template
- Submit PR

---

## Coding Standards

### TypeScript
- Use strict mode
- Define types explicitly
- Avoid `any` type
- Use interfaces over types when possible

```typescript
// ✅ Good
interface Vehicle {
  id: number;
  chassisNumber: string;
  make: string;
  model: string;
}

// ❌ Bad
interface Vehicle {
  id: any;
  chassisNumber: any;
  [key: string]: any;
}
```

### React Components
- Use functional components with hooks
- Keep components focused and small
- Use TypeScript for props
- Memoize expensive computations

```typescript
// ✅ Good
interface VehicleListProps {
  vehicles: Vehicle[];
  onSelect: (vehicle: Vehicle) => void;
}

export function VehicleList({ vehicles, onSelect }: VehicleListProps) {
  return (
    <div>
      {vehicles.map(vehicle => (
        <div key={vehicle.id} onClick={() => onSelect(vehicle)}>
          {vehicle.make} {vehicle.model}
        </div>
      ))}
    </div>
  );
}

// ❌ Bad
export function VehicleList(props) {
  return (
    <div>
      {props.vehicles.map((v, i) => (
        <div key={i} onClick={() => props.onSelect(v)}>
          {v.make} {v.model}
        </div>
      ))}
    </div>
  );
}
```

### Backend Procedures
- Use tRPC procedures
- Validate inputs with Zod
- Handle errors properly
- Return typed responses

```typescript
// ✅ Good
export const createVehicle = protectedProcedure
  .input(z.object({
    chassisNumber: z.string().min(1),
    make: z.string().min(1),
    model: z.string().min(1),
  }))
  .mutation(async ({ ctx, input }) => {
    if (ctx.user.role !== 'admin') {
      throw new TRPCError({ code: 'FORBIDDEN' });
    }
    return await db.createVehicle(input);
  });
```

### Styling
- Use Tailwind CSS utilities
- Follow design system
- Avoid inline styles
- Use semantic HTML

```typescript
// ✅ Good
<div className="p-4 rounded-lg border border-border bg-card">
  <h2 className="text-lg font-semibold text-foreground">Title</h2>
</div>

// ❌ Bad
<div style={{ padding: '16px', borderRadius: '8px', border: '1px solid #ccc' }}>
  <h2 style={{ fontSize: '18px', fontWeight: 'bold' }}>Title</h2>
</div>
```

### File Organization
- One component per file
- Group related files in folders
- Use index.ts for exports
- Clear naming conventions

```
components/
├── VehicleForm.tsx
├── VehicleList.tsx
├── VehicleDetail.tsx
└── index.ts (exports all)

pages/
├── Inventory.tsx
├── Sales.tsx
└── Dashboard.tsx
```

---

## Commit Guidelines

### Commit Message Format
```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types
- **feat:** New feature
- **fix:** Bug fix
- **docs:** Documentation
- **style:** Code style (formatting, etc.)
- **refactor:** Code refactoring
- **perf:** Performance improvement
- **test:** Test addition/modification
- **chore:** Build, dependencies, etc.

### Examples
```bash
# Feature
git commit -m "feat(inventory): add chassis number search"

# Bug fix
git commit -m "fix(dashboard): correct profit calculation"

# Documentation
git commit -m "docs(readme): add installation guide"

# Test
git commit -m "test(sales): add sales form validation tests"
```

### Commit Best Practices
- Write clear, descriptive messages
- Use present tense ("add" not "added")
- Keep commits atomic (one logical change)
- Reference issues when relevant

```bash
# Good
git commit -m "feat(expenses): add expense categorization

- Add 11 expense categories
- Update expense form with category selector
- Add category filtering to expense list

Fixes #123"

# Bad
git commit -m "updates"
git commit -m "fix stuff"
```

---

## Pull Request Process

### Before Creating PR
- [ ] Code follows coding standards
- [ ] Tests pass (`pnpm test`)
- [ ] Type check passes (`pnpm check`)
- [ ] Code formatted (`pnpm format`)
- [ ] Documentation updated
- [ ] No console errors/warnings

### PR Description Template
```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Related Issues
Fixes #123

## Changes Made
- Change 1
- Change 2
- Change 3

## Testing
- [ ] Unit tests added/updated
- [ ] Manual testing completed
- [ ] No breaking changes

## Screenshots (if applicable)
[Add screenshots for UI changes]

## Checklist
- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Comments added for complex logic
- [ ] Documentation updated
- [ ] Tests pass locally
- [ ] No new warnings generated
```

### PR Review Process
1. At least one review required
2. Automated checks must pass
3. Conflicts must be resolved
4. Feedback addressed
5. Approved and merged

---

## Testing

### Writing Tests

#### Unit Tests
```typescript
import { describe, it, expect } from "vitest";
import { calculateProfit } from "@/lib/calculations";

describe("calculateProfit", () => {
  it("should calculate profit correctly", () => {
    const result = calculateProfit(1000, 800);
    expect(result).toBe(200);
  });

  it("should handle negative profit", () => {
    const result = calculateProfit(800, 1000);
    expect(result).toBe(-200);
  });
});
```

#### Component Tests
```typescript
import { render, screen } from "@testing-library/react";
import { VehicleForm } from "@/components/VehicleForm";

describe("VehicleForm", () => {
  it("should render form fields", () => {
    render(<VehicleForm />);
    expect(screen.getByLabelText(/chassis number/i)).toBeInTheDocument();
  });
});
```

### Running Tests
```bash
# Run all tests
pnpm test

# Watch mode
pnpm test -- --watch

# Coverage
pnpm test -- --coverage

# Specific file
pnpm test -- vehicle.test.ts
```

### Test Coverage
- Aim for 80%+ coverage
- Test critical paths
- Test error cases
- Test edge cases

---

## Documentation

### Update Documentation When
- Adding new features
- Changing API endpoints
- Modifying database schema
- Changing configuration
- Adding new dependencies

### Documentation Files
- **README.md** - Project overview
- **INSTALLATION.md** - Setup guide
- **FEATURES.md** - Feature documentation
- **API.md** - API documentation (create if needed)
- **CONTRIBUTING.md** - This file

### Documentation Standards
- Use clear, concise language
- Include code examples
- Add screenshots for UI changes
- Keep documentation up-to-date
- Use proper formatting

---

## Common Development Tasks

### Add New Feature

1. Create feature branch
```bash
git checkout -b feature/new-feature
```

2. Update database schema (if needed)
```typescript
// drizzle/schema.ts
export const newTable = mysqlTable("new_table", {
  // ... columns
});
```

3. Generate migration
```bash
pnpm drizzle-kit generate
```

4. Create database helper
```typescript
// server/db.ts
export async function createNewRecord(data) {
  // ... implementation
}
```

5. Create tRPC procedure
```typescript
// server/routers.ts
newFeature: router({
  create: protectedProcedure
    .input(z.object({ /* ... */ }))
    .mutation(async ({ ctx, input }) => {
      // ... implementation
    }),
});
```

6. Create frontend component
```typescript
// client/src/components/NewFeature.tsx
export function NewFeature() {
  // ... implementation
}
```

7. Create tests
```typescript
// server/newFeature.test.ts or client/src/__tests__/newFeature.test.ts
describe("New Feature", () => {
  // ... tests
});
```

8. Update documentation
```markdown
# FEATURES.md
## New Feature
Description and usage...
```

### Fix a Bug

1. Create bugfix branch
```bash
git checkout -b bugfix/issue-description
```

2. Locate and fix bug
3. Add test to prevent regression
4. Verify fix works
5. Commit and push
6. Create PR

### Update Dependencies

1. Check for updates
```bash
pnpm outdated
```

2. Update specific package
```bash
pnpm update package-name
```

3. Test thoroughly
```bash
pnpm test
pnpm check
```

4. Commit
```bash
git commit -m "chore: update dependencies"
```

---

## Troubleshooting

### Tests Failing
```bash
# Clear cache
pnpm test -- --clearCache

# Run again
pnpm test
```

### Type Errors
```bash
# Run type check
pnpm check

# Fix errors in code
# Restart dev server
pnpm dev
```

### Merge Conflicts
```bash
# Update main branch
git fetch upstream
git rebase upstream/main

# Resolve conflicts in editor
# Stage resolved files
git add .

# Continue rebase
git rebase --continue
```

---

## Getting Help

- Check existing issues
- Review documentation
- Ask in discussions
- Create new issue with details

---

## Recognition

Contributors will be recognized in:
- CONTRIBUTORS.md file
- Release notes
- GitHub contributors page

---

Thank you for contributing! 🎉

Your contributions help make Al Makkah Motors better for everyone.
