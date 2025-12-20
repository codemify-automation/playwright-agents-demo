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

## Learn More

- [Playwright Test Agents Documentation](https://playwright.dev/docs/test-agents)
- [Playwright Documentation](https://playwright.dev/docs/intro)
- [Playwright Training](https://learn.microsoft.com/en-us/training/modules/build-with-playwright/)
