# TypeScript Scripts

A collection of TypeScript utility scripts for various programming tasks.

## Projects

### Frequency Counter
A beginner-level program that counts character frequencies in user input strings.

**Features:**
- Takes string input from the user via command line
- Counts occurrences of each character
- Displays results in order of first appearance
- Uses TypeScript `Map` for efficient character tracking

Then enter a string when prompted to see the character frequency analysis.

**Example:**
```
Enter a string: hello
Character frequencies:
h:1, e:1, l:2, o:1
```

## Setup

### Prerequisites
- Node.js (v18 or higher recommended)
- npm or yarn

### Installation
```bash
npm install
npm install prompt-sync
```

### Dependencies
- **prompt-sync** - For reading user input from command line
- **typescript** - TypeScript compiler

## Running Scripts

Use `tsx` to run TypeScript scripts directly without manual compilation:

```bash
npx tsx frequency-counter/app.ts
```

## Project Configuration

- **tsconfig.json** - TypeScript compiler configuration with ES modules support
- **package.json** - Project dependencies and metadata
