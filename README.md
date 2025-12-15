# MultiBank Group Assignment - Web UI Automation Framework

A comprehensive Playwright-based web automation framework designed for testing the MultiBank Group trading platform. This framework provides a robust, scalable solution for UI testing with multi-browser support and advanced reporting capabilities.

## Features

- **Multi-Browser Testing**: Support for Chromium, Firefox, and WebKit browsers
- **Page Object Model**: Clean, maintainable test architecture using the Page Object Model pattern
- **Custom Fixtures**: Enhanced Playwright fixtures for streamlined test setup
- **Advanced Reporting**: HTML reports with video recordings and screenshots on failure
- **Environment Configuration**: Flexible configuration through environment variables
- **Cross-Platform**: Compatible with Windows, macOS, and Linux

## Project Structure

```
multibankgroup-assignment/
├── src/
│   ├── page-objects/           # Page Object Model implementation
│   │   ├── base/              # Base classes and utilities
│   │   ├── fixtures/          # Custom test fixtures
│   │   ├── locators/          # Element selectors and locators
│   │   ├── pages/             # Page object classes
│   │   └── utils/             # Utility functions and helpers
│   └── tests/                 # Test specifications
├── playwright.config.ts       # Playwright configuration
├── package.json              # Project dependencies
└── README.md                 # Project documentation
```

## Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager
- Git

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd multibankgroup-assignment
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install Playwright browsers**
   ```bash
   npx playwright install
   ```

## Configuration

### Environment Variables

The framework supports the following environment variables:

| Variable | Description | Default Value |
|----------|-------------|---------------|
| `BASE_URL` | Target application URL | `https://trade.multibank.io` |
| `HEADLESS` | Run tests in headless mode | `true` |
| `TIMEOUT` | Test timeout in milliseconds | `30000` |

### Playwright Configuration

The framework is configured in `playwright.config.ts` with the following key settings:

- **Test Directory**: `./src/tests`
- **Timeout**: 30 seconds per test
- **Retries**: 1 retry on failure
- **Workers**: 3 parallel workers
- **Reporter**: HTML reports (never auto-open)
- **Screenshots**: Captured only on failure
- **Videos**: Recorded only on failure

## Running Tests

### Run all tests
```bash
npx playwright test
```

### Run tests in specific browser
```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

### Run tests in headed mode
```bash
HEADLESS=false npx playwright test
```

### Run specific test file
```bash
npx playwright test navigation.spec.ts
```

### Run tests with specific base URL
```bash
BASE_URL=https://staging.multibank.io npx playwright test
```

### Generate and open HTML report
```bash
npx playwright show-report
```

## Architecture

### Page Object Model

The framework implements the Page Object Model pattern for better test maintainability:

- **BasePage**: Abstract base class providing common functionality
- **Page Classes**: Specific page implementations (e.g., `HomePage`)
- **Locators**: Centralized element selectors
- **Fixtures**: Custom test fixtures for dependency injection

### Key Components

#### Base Classes
- `BasePage`: Provides common page functionality and element interaction methods
- `BaseLocators`: Base locator class for consistent element targeting

#### Fixtures
- `home`: HomePage fixture for testing homepage functionality
- Custom fixtures provide page instances with proper initialization

#### Utilities
- `waits`: Custom wait utilities for handling asynchronous operations
- Environment configuration management

## Test Examples

### Navigation Testing
The framework includes comprehensive navigation testing:

```typescript
test('Top navigation menu displays correctly', async ({ home }) => {
  expect(await home.isTopNavVisible()).toBeTruthy();
  
  const expected = ['Dashboard', 'Markets', 'Trade', 'More'];
  for (const navItem of expected) {
    const isVisible = await home.getMenuOptions(navItem);
    await expect(isVisible).toBeTruthy();
  }
});
```

### Custom Page Methods
- `isTopNavVisible()`: Checks if top navigation is visible
- `getMenuOptions(option)`: Retrieves specific menu option visibility
- `getMenuOptionsByName()`: Gets all menu option text content
- `verifyMenuOptionsLinks(option)`: Clicks and verifies menu navigation

## Reporting

The framework provides comprehensive reporting:

- **HTML Reports**: Detailed test results with screenshots
- **Video Recordings**: Captured on test failures
- **Screenshots**: Automatically taken on assertion failures
- **Console Logs**: Browser console output captured
- **Network Logs**: Network activity monitoring

Reports are generated in the `playwright-report/` directory and can be viewed using:
```bash
npx playwright show-report
```

## Development

### Adding New Tests

1. Create test files in `src/tests/`
2. Use appropriate fixtures for page objects
3. Follow the existing naming conventions
4. Include proper assertions and cleanup

### Extending Page Objects

1. Add new page classes in `src/page-objects/pages/`
2. Define locators in `src/page-objects/locators/`
3. Create corresponding fixtures if needed
4. Add utility functions to `src/page-objects/utils/`

### Best Practices

- Use descriptive test names
- Implement proper wait strategies
- Keep locators centralized and reusable
- Use fixtures for common setup/teardown
- Include both positive and negative test cases
- Document complex test scenarios

## Troubleshooting

### Common Issues

1. **Browser Installation**: Ensure all browsers are installed
   ```bash
   npx playwright install --with-deps
   ```

2. **Timeout Issues**: Adjust timeout in configuration or environment variables
   ```bash
   TIMEOUT=60000 npx playwright test
   ```

3. **Headless vs Headed**: Use `HEADLESS=false` for debugging
   ```bash
   HEADLESS=false npx playwright test --headed
   ```

### Debug Mode

Run tests in debug mode for step-by-step execution:
```bash
npx playwright test --debug
```

## Contributing

1. Follow the existing code structure and conventions
2. Write descriptive test names and comments
3. Include proper error handling and cleanup
4. Update documentation for new features
5. Ensure all tests pass before submitting

## License

This project is licensed under the ISC License.

## Support

For issues, questions, or contributions, please refer to the project repository or contact the development team.
