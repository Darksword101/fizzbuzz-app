# FizzBuzz App - Architecture Diagram

## Component Architecture

```mermaid
graph TB
    subgraph "React Application"
        User[User Interface] --> App[App.tsx<br/>Main Component]
        
        App --> State[React State Management]
        State --> |fizzBuzzLimit| App
        State --> |divisor1, divisor2| App
        State --> |phrase1, phrase2| App
        State --> |results[]| App
        
        App --> InputSection[Input Controls Section]
        InputSection --> LimitInput[Fizz Buzz Limit Input]
        InputSection --> Div1Input[Divisor 1 Input]
        InputSection --> Phrase1Input[Phrase 1 Input]
        InputSection --> Div2Input[Divisor 2 Input]
        InputSection --> Phrase2Input[Phrase 2 Input]
        InputSection --> GenButton[Generate Button]
        
        GenButton --> |onClick| HandleGenerate[handleGenerate Function]
        
        HandleGenerate --> Validation{Validation<br/>divisor1/2 !== 0?}
        Validation --> |Invalid| Alert[Alert Error Message]
        Validation --> |Valid| DefaultCheck{Check Empty<br/>Phrases}
        DefaultCheck --> |Apply Defaults| CreateInstance[Create FizzBuzz Instance]
        
        CreateInstance --> FizzBuzz[FizzBuzz.ts<br/>Business Logic Class]
        
        App --> ResultsSection[Results Display Section]
        ResultsSection --> ResultGrid[Result Grid]
        ResultGrid --> ResultItems[Result Items<br/>index: value]
    end
    
    subgraph "FizzBuzz Class"
        FizzBuzz --> Constructor[Constructor<br/>divisor1, divisor2<br/>phrase1, phrase2]
        Constructor --> PrivateFields[Private Fields<br/>Store Configuration]
        
        FizzBuzz --> Generate[generate Method<br/>limitNumber]
        Generate --> Loop[Loop 0 to limitNumber]
        Loop --> Evaluate[evaluate Method<br/>num]
        
        Evaluate --> CheckDiv1{Divisible by<br/>divisor1?}
        Evaluate --> CheckDiv2{Divisible by<br/>divisor2?}
        
        CheckDiv1 --> |Yes & Yes| CombinedPhrase[Return phrase1+phrase2]
        CheckDiv1 --> |Yes Only| Phrase1[Return phrase1]
        CheckDiv2 --> |Yes Only| Phrase2[Return phrase2]
        CheckDiv1 --> |No & No| EmptyString[Return empty string]
        
        FizzBuzz --> SetDivisors[setDivisors Method<br/>Validation]
        FizzBuzz --> SetPhrases[setPhrases Method]
        FizzBuzz --> GetConfig[getConfig Method]
        
        Generate --> |Returns| ResultArray[String Array]
        ResultArray --> |Updates| State
    end
    
    subgraph "Styling"
        App --> CSS1[App.css<br/>Component Styles]
        App --> CSS2[index.css<br/>Global Theme]
        CSS1 --> Theme[Light Blue Theme<br/>#e3f2fd, #1976d2]
        CSS2 --> Theme
    end
    
    style App fill:#1976d2,color:#fff
    style FizzBuzz fill:#1976d2,color:#fff
    style HandleGenerate fill:#64b5f6
    style Validation fill:#ffb74d
    style Theme fill:#e3f2fd,color:#1e3a5f
```

## Data Flow Diagram

```mermaid
sequenceDiagram
    participant User
    participant App
    participant State
    participant Validation
    participant FizzBuzz
    participant UI
    
    User->>App: Enter inputs (limit, divisors, phrases)
    App->>State: Update state values
    
    User->>App: Click Generate button
    App->>Validation: Check divisor1 !== 0 && divisor2 !== 0
    
    alt Divisors are 0
        Validation->>User: Show alert error
    else Divisors valid
        Validation->>App: Proceed
        App->>App: Apply default phrases if empty
        App->>FizzBuzz: new FizzBuzz(divisor1, divisor2, phrase1, phrase2)
        FizzBuzz->>FizzBuzz: Store configuration
        App->>FizzBuzz: generate(fizzBuzzLimit)
        
        loop For i = 0 to fizzBuzzLimit
            FizzBuzz->>FizzBuzz: evaluate(i)
            FizzBuzz->>FizzBuzz: Check divisibility
            FizzBuzz->>FizzBuzz: Return phrase/empty string
        end
        
        FizzBuzz->>App: Return results array
        App->>State: Update results state
        State->>UI: Re-render results grid
        UI->>User: Display results
    end
```

## Class Structure

```mermaid
classDiagram
    class FizzBuzz {
        -divisor1: number
        -divisor2: number
        -phrase1: string
        -phrase2: string
        +constructor(divisor1, divisor2, phrase1, phrase2)
        +evaluate(num: number): string
        +generate(limitNumber: number): string[]
        +setDivisors(divisor1: number, divisor2: number): void
        +setPhrases(phrase1: string, phrase2: string): void
        +getConfig(): Config
    }
    
    class App {
        -fizzBuzzLimit: number
        -divisor1: number
        -divisor2: number
        -phrase1: string
        -phrase2: string
        -results: string[]
        +handleGenerate(): void
        +render(): JSX.Element
    }
    
    class Config {
        +divisor1: number
        +divisor2: number
        +phrase1: string
        +phrase2: string
    }
    
    App --> FizzBuzz: uses
    FizzBuzz --> Config: returns
```

## File Dependencies

```mermaid
graph LR
    Index[index.html] --> Main[main.tsx]
    Main --> App[App.tsx]
    Main --> IndexCSS[index.css]
    
    App --> FizzBuzz[FizzBuzz.ts]
    App --> AppCSS[App.css]
    App --> React[React Library]
    
    Vite[vite.config.ts] --> Build[Build Process]
    TSConfig[tsconfig.json] --> TypeScript[TypeScript Compiler]
    Package[package.json] --> Dependencies[Dependencies]
    
    style FizzBuzz fill:#4caf50
    style App fill:#2196f3
    style Main fill:#ff9800
```

## How to Render

### Option 1: VS Code Extension
1. Install "Markdown Preview Mermaid Support" extension
2. Open this file (ARCHITECTURE.md)
3. Press `Ctrl+Shift+V` (or `Cmd+Shift+V` on Mac) for preview
4. Right-click on diagram and save as image

### Option 2: Online Tool
1. Go to https://mermaid.live
2. Copy any mermaid code block above
3. Paste into the editor
4. Click "Download PNG" or "Download SVG"

### Option 3: GitHub
- Push this file to GitHub - diagrams render automatically in markdown preview
