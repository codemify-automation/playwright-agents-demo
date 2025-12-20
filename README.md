# Playwright Test Agents Demo

This project demonstrates the use of Playwright Test Agents for automated test planning, generation, and healing.

## Demo Application

This project uses the [Codemify Demo Store](https://codemify-demo-app.vercel.app/demo-app) as the test application - a sample e-commerce site for demonstrating Playwright test automation capabilities.

URL: [https://codemify-demo-app.vercel.app/demo-app](https://codemify-demo-app.vercel.app/demo-app)

## What are Playwright Test Agents?

Playwright comes with three AI-powered Test Agents:

- 🎭 **Planner** - Explores your app and produces a Markdown test plan
- 🎭 **Generator** - Transforms the Markdown plan into executable Playwright Test files
- 🎭 **Healer** - Executes the test suite and automatically repairs failing tests

These agents can be used independently, sequentially, or as chained calls in an agentic loop to produce comprehensive test coverage for your product.

## Prerequisites

- Node.js (v18 or later)
- VS Code v1.105 or later (released October 9, 2025) for the agentic experience to function properly
- An AI assistant (like GitHub Copilot with Claude Sonnet, GPT, Gemini, or another AI model)

## Installation

1. **Install Playwright** (if not already installed):

   ```bash
   npm init playwright@latest
   ```

2. **Initialize Playwright Test Agents**:

   ```bash
   npx playwright init-agents --loop=vscode
   ```

   This command generates agent definitions that should be regenerated whenever Playwright is updated to pick up new tools and instructions.

## Project Structure

```
repo/
├── .github/                    # agent definitions
├── specs/                      # human-readable test plans
│   └── basic-operations.md
├── tests/                      # generated Playwright tests
│   ├── seed.spec.ts           # seed test for environment
│   └── ...
├── playwright.config.ts
└── package.json
```

## How to Use Playwright Test Agents

### 1. 🎭 Planner Agent

The Planner explores your app and produces a test plan for scenarios and user flows.

**Input:**

- A clear request (e.g., "Generate a plan for guest checkout")
- Add the `seed.spec.ts` test that sets up the environment as context in the chat

**Usage:**
Simply ask your AI assistant:

```
"Explore our Codemify Store application and create a test plan for the most critical user workflows"
```

**Output:**

- A Markdown test plan saved in `specs/` directory
- Human-readable but precise enough for test generation

### 2. 🎭 Generator Agent

The Generator uses the Markdown plan to produce executable Playwright Tests, verifying selectors and assertions live.

**Input:**

- Add the Markdown test plan from `specs/` directory as context in the chat

**Usage:**
Ask your AI assistant:

```
"Generate a test for #### 1.1. Successful login with standard user scenario"
```

**Output:**

- A test suite under `tests/` directory
- May include initial errors that can be automatically healed

### 3. 🎭 Healer Agent

When tests fail, the Healer agent automatically repairs them.

**Process:**

1. Replays the failing steps
2. Inspects the current UI to locate equivalent elements or flows
3. Suggests patches (e.g., locator updates, wait adjustments, data fixes)
4. Re-runs the test until it passes or until guardrails stop the loop

**Input:**

- Add the `tests/` directory as context in the chat if you want to heal all your tests or add the specific failing test file if you want to heal a single test.

**Usage:**
Ask your AI assistant:

```
"Fix my tests"
```

**Output:**

- A passing test, or a skipped test if the functionality is broken

## Best Practices

1. **Maintain a seed test**: Always have a `seed.spec.ts` that properly sets up your application state
2. **Regenerate agents**: Run `npx playwright init-agents --loop=vscode` after updating Playwright
3. **Review generated tests**: While agents are powerful, always review and understand generated tests
4. **Use meaningful names**: Give clear, descriptive names to your test plans and scenarios
5. **Leverage the loop**: Use agents sequentially (planner → generator → healer) for best results

## Other Prompts used in this Demo

### 1. Generating a Page Object Model (POM)

By default the Generator agent will not create a Page Object Model (POM) if you don't explicitly request it. So in order to generate a POM for your tests, you can provide the following prompt:

```
"Generate a Page Object Model for my tests"
```

**Warning:**

If the generator agent doesn't have `"edit"` tool available by default in its definition on `.github/agents/playwright-test-generator.agent.md` it won't be able to generate the POM and apply to your test files, but instead it will generate the POM code inside the chat.

You can resolve this in 3 ways:

- copy-paste the generated code manually into your project
- switch to the regular `Copilot Agent` and ask it to update your tests using the POM
- you can add the `"edit"` tool to the Generator agent definition and then ask it to apply the POM to your tests.

### 2. Generating Fixtures

If you want to apply the DRY principle to your tests and avoid repeating the same setup code in multiple tests, you can create custom Playwright test fixtures.

In our example we used this prompt to create an authenticated page fixture:

```
Create a Playwright test fixture called `authenticatedPage` that automatically logs in a user before each test.

Requirements:
- Create the fixture in `tests/fixtures/auth.fixture.ts`
- The fixture should extend the base Playwright test
- Type the fixture to return a `Page` object
- Use the `LoginPage` class from `../../pages` to perform the login
- Navigate to the login page and call `loginAsStandardUser()` method
- Pass the authenticated page to tests using `await use(page)`
- Export both the custom `test` object and `expect` from '@playwright/test'

The fixture should follow this pattern:
1. Import test as base and create a custom test object
2. Define a type for the fixture that includes `authenticatedPage: Page`
3. Extend the base test with the fixture
4. In the fixture function, perform the login setup
5. Use `await use(page)` to provide the page to the test

This allows tests to import the custom test and use `{ authenticatedPage }` instead of `{ page }` when they need an authenticated session, while keeping the regular `{ page }` fixture available for tests that don't need authentication.
```

### 3. Creating a file with instructions

As the Playwright Agents don't genrate tests using POM and fixutres by default, you can create a file with instructions for the Generator agent to follow when generating future tests, so that you don't have to repeat yourself every time. You can do this by providing the following prompt:

```
Create an instructions file with all the steps needed to write Playwright tests, with page object model and fixtures, so that we can reuse it for the other tests in the test plan.
```

## Learn More

- [Playwright Test Agents Documentation](https://playwright.dev/docs/test-agents)
- [Playwright Documentation](https://playwright.dev/docs/intro)
