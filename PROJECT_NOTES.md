# FizzBuzz App - Project Notes

## Project Overview
A React + TypeScript + Vite application that generates FizzBuzz output with customizable divisors and phrases.

## What Has Been Completed

### 1. Project Setup
- Created React + TypeScript + Vite project structure
- Installed all dependencies
- Set up development environment

### 2. Core Functionality (FizzBuzz.ts)
- **FizzBuzz class** with the following methods:
  - `constructor()` - Initializes with divisors (default 3, 5) and phrases (default "fizz", "buzz")
  - `evaluate(num)` - Evaluates a single number and returns appropriate phrase or empty string
  - `generate(limitNumber)` - Generates array of results from 0 to limitNumber
  - `setDivisors()` - Updates divisors with validation (must be > 0)
  - `setPhrases()` - Updates phrases
  - `getConfig()` - Returns current configuration

### 3. User Interface (App.tsx)
- Input fields for:
  - Fizz Buzz Limit (renamed from Max Number)
  - Divisor 1 and Divisor 2
  - Phrase 1 and Phrase 2
- Generate button to trigger FizzBuzz calculation
- Results display in a grid layout

### 4. Styling (App.css & index.css)
- Changed theme from black to light blue
- Light blue background (#e3f2fd)
- Blue accents (#1976d2, #1565c0)
- Responsive grid layout for results

### 5. Business Logic Rules
- Numbers divisible by divisor1 only: display phrase1
- Numbers divisible by divisor2 only: display phrase2
- Numbers divisible by both: display phrase1 + phrase2 (concatenated)
- Numbers not divisible by either: display empty string (no output)

### 6. Input Handling & Validation
- Empty phrase inputs default to "fizz" and "buzz"
- Divisors cannot be 0 (error popup if attempted)
- Improved number input handling to prevent leading zero issues

## Current Behavior
- User sets limit number, divisors, and phrases
- Click Generate to see results
- Results show format: `index: result`
- Only numbers divisible by at least one divisor display output

## Exceptions Currently Handled

### 1. Zero Divisors
- **Location**: `App.tsx` - `handleGenerate()`
- **Handling**: Alert popup with error message, prevents generation
- **Message**: "Error: Divisors cannot be 0. Please enter values greater than 0."

### 2. Empty Phrase Inputs
- **Location**: `App.tsx` - `handleGenerate()`
- **Handling**: Defaults to "fizz" and "buzz" when trimmed input is empty
- **Code**: 
  ```typescript
  const finalPhrase1 = phrase1.trim() === "" ? "fizz" : phrase1;
  const finalPhrase2 = phrase2.trim() === "" ? "buzz" : phrase2;
  ```

### 3. Divisor Validation in Class
- **Location**: `FizzBuzz.ts` - `setDivisors()`
- **Handling**: Throws error if divisors <= 0
- **Note**: Currently not called by UI, but available for programmatic use

## Potential Unhandled Exceptions & Edge Cases

### 1. Negative Divisors
- **Issue**: Users can input negative numbers in divisor fields
- **Current State**: No validation preventing negative divisors
- **Recommendation**: Add validation in `handleGenerate()` similar to zero check
- **Suggested Fix**:
  ```typescript
  if (divisor1 <= 0 || divisor2 <= 0) {
    alert("Error: Divisors must be greater than 0.");
    return;
  }
  ```

### 2. Negative Limit Number
- **Issue**: Users can input negative limit numbers
- **Current State**: No validation, would result in empty results array
- **Recommendation**: Add validation or change input min to 0 and enforce it
- **Suggested Fix**:
  ```typescript
  if (fizzBuzzLimit < 0) {
    alert("Error: Fizz Buzz Limit cannot be negative.");
    return;
  }
  ```

### 3. Very Large Limit Numbers
- **Issue**: Setting limit to extremely large values (e.g., 1000000) could cause:
  - Performance issues
  - Browser freeze/crash
  - Memory consumption
- **Current State**: No upper bound limit
- **Recommendation**: Add reasonable max limit (e.g., 10000) or warning
- **Suggested Fix**:
  ```typescript
  if (fizzBuzzLimit > 10000) {
    const proceed = confirm("Large limit may cause performance issues. Continue?");
    if (!proceed) return;
  }
  ```

### 4. Division by Zero Edge Cases
- **Issue**: While 0 divisors are caught, the modulo operation could still fail in edge cases
- **Current State**: Protected by zero check in `handleGenerate()`
- **Status**: Currently handled adequately

### 5. Non-Integer Divisors
- **Issue**: Type is `number`, so decimals like 3.5 are technically allowed
- **Current State**: No validation for integer values
- **Recommendation**: Consider enforcing integer divisors
- **Suggested Fix**: Use `parseInt()` or add validation

### 6. Same Divisor Values
- **Issue**: If divisor1 === divisor2, numbers divisible by both will show concatenated phrase
- **Current State**: Works as designed but might be confusing UX
- **Example**: divisor1=3, divisor2=3, number 3 shows "fizzbuzz"
- **Recommendation**: Consider warning user or handling specially

### 7. Input Field Empty State on Load
- **Issue**: If user clears divisor field completely, value becomes 0
- **Current State**: Handled by onChange logic and zero check
- **Status**: Adequately handled

### 8. Special Characters in Phrases
- **Issue**: Users can input any string including special characters, HTML, etc.
- **Current State**: No sanitization
- **Risk**: Low (React escapes by default), but could cause display issues
- **Status**: React handles XSS protection, but consider trimming whitespace

### 9. Browser Compatibility
- **Issue**: Modern JavaScript features may not work in older browsers
- **Current State**: Vite builds for modern browsers by default
- **Status**: Fine for modern development

### 10. Results Display for Empty Strings
- **Issue**: Empty results still create div elements with just index
- **Current State**: Shows "0:", "1:", etc. even when result is empty
- **Recommendation**: Filter out empty results or hide empty items
- **Suggested Fix**:
  ```typescript
  {results.map((result, index) => (
    result !== "" && (
      <div key={index} className="result-item">
        {index}: {result}
      </div>
    )
  ))}
  ```

## What Is Left To Do

### Required Tasks
- None - core functionality is complete

### Optional Enhancements
1. Add validation for negative divisors
2. Add validation for negative limit numbers
3. Add performance warning for large limits
4. Filter out empty results from display
5. Add integer validation for divisors
6. Add warning when divisor1 === divisor2
7. Add input field placeholder text for better UX
8. Add reset/clear button
9. Add example presets (Classic FizzBuzz, custom variations)
10. Add unit tests for FizzBuzz class
11. Add ability to download/export results
12. Add keyboard shortcuts (Enter to generate)

## Documentation Generated
- **ARCHITECTURE.md** - Comprehensive architecture documentation with embedded Mermaid diagrams
- **component-architecture.mmd** - Visual representation of React components and FizzBuzz class structure
- **data-flow.mmd** - Sequence diagram showing user interaction flow
- **class-structure.mmd** - Class diagram showing FizzBuzz class and App component relationships
- **file-dependencies.mmd** - Diagram showing how project files depend on each other

All `.mmd` files can be opened with the Mermaid Chart extension in VS Code or exported to images using https://mermaid.live

## File Structure
```
fizzbuzz-app/
├── src/
│   ├── FizzBuzz.ts                 # Core FizzBuzz logic class
│   ├── App.tsx                     # Main React component with UI
│   ├── App.css                     # Component-specific styles
│   ├── index.css                   # Global styles and theme
│   └── main.tsx                    # React entry point
├── public/                         # Static assets
├── index.html                      # HTML template
├── package.json                    # Dependencies and scripts
├── vite.config.ts                  # Vite configuration
├── tsconfig.json                   # TypeScript configuration
├── PROJECT_NOTES.md                # This file - session notes
├── ARCHITECTURE.md                 # Architecture documentation with embedded Mermaid diagrams
├── component-architecture.mmd      # Component architecture diagram
├── data-flow.mmd                   # Data flow sequence diagram
├── class-structure.mmd             # Class structure diagram
└── file-dependencies.mmd           # File dependencies diagram

```

## Development Commands
- `npm run dev` - Start development server (http://localhost:5173/)
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Key Design Decisions
1. **Empty output for non-divisible numbers** - Cleaner display, only shows relevant results
2. **Default phrases** - "fizz" and "buzz" maintained as defaults when user clears input
3. **Light blue theme** - Changed from default dark theme for better visibility
4. **Variable naming** - Changed "maxNumber" to "limitNumber" for clarity
5. **Zero divisor handling** - Alert popup prevents invalid calculations

## Notes for Future Development
- Consider implementing the optional enhancements listed above
- Review and implement additional exception handling as needed
- Consider adding TypeScript strict mode if not already enabled
- Consider adding ESLint rules for better code quality
- May want to add accessibility (a11y) improvements for screen readers
