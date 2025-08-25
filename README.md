# Eliza JavaScript Implementation

A modern JavaScript implementation of the classic Eliza chatbot, originally developed by Joseph Weizenbaum in the 1960s. This version faithfully recreates Eliza's pattern-matching and response generation system while providing a clean, modular codebase.

## Credits and Attribution

This implementation is based on the Java version of Eliza by Charles Hayden. The JavaScript port maintains the same algorithmic structure and functionality while modernizing the code organization and adding web-based interactivity.

**Original Java Implementation**: [https://github.com/codeanticode/eliza](https://github.com/codeanticode/eliza)

## Overview

Eliza is a computer program that simulates a psychotherapist, engaging in conversation by recognizing patterns in user input and responding with appropriate therapeutic-like responses. This implementation uses a rule-based system with keywords, decomposition patterns, and reassembly templates to generate responses.

## Features

- Pattern matching and response generation
- Keyword ranking and priority system
- Synonym handling for flexible input recognition
- Memory system for context retention
- Pre/post transformation rules
- Modular, maintainable architecture

## Project Structure

```
ElizaJS/
├── README.md           # This file
├── index.html          # Main entry point
├── src/               # Source code modules
│   ├── utils.js       # Utility classes (EString, WordList, etc.)
│   ├── decomp.js      # Decomposition classes
│   ├── keys.js        # Key matching system
│   ├── synonyms.js    # Synonym handling
│   ├── memory.js      # Memory system
│   ├── eliza-main.js  # Main Eliza class
│   └── test.js        # Test functions
└── data/              # Data files
    └── script.js      # Eliza script content
```

## Architecture

The implementation is organized into several key components:

### Core Classes

- **Eliza**: Main class handling conversation flow and input processing
- **Key**: Represents keywords with associated decomposition rules
- **Decomp**: Handles pattern decomposition and reassembly
- **SynList**: Manages synonym groups for flexible matching
- **Mem**: Provides memory functionality for context retention

### Utility Classes

- **EString**: String manipulation and pattern matching utilities
- **WordList**: Collection class for managing word lists
- **PrePostList**: Handles pre and post transformation rules

## Usage

### Running the Chatbot

1. Open `index.html` in a web browser
2. The chatbot will initialize and display its greeting
3. Type messages in the input field and press Enter
4. Eliza will respond based on pattern matching rules

### Script Format

Eliza uses a custom script format with the following rule types:

- `initial:` - Greeting message
- `final:` - Goodbye message
- `quit:` - Quit commands
- `pre:` - Pre-transformation rules
- `post:` - Post-transformation rules
- `synon:` - Synonym groups
- `key:` - Keyword definitions with rankings
- `decomp:` - Decomposition patterns
- `reasmb:` - Reassembly templates

## Technical Details

### Pattern Matching

Eliza uses a sophisticated pattern matching system:

1. **Keyword Recognition**: Input is scanned for keywords
2. **Ranking System**: Keywords are ranked by priority
3. **Decomposition**: Patterns are broken down using wildcards
4. **Reassembly**: Response templates are assembled with matched content
5. **Fallback**: Default responses for unmatched input

### Key Concepts

- **Keywords**: Words that trigger specific response patterns
- **Decomposition Rules**: How to break down input around keywords
- **Reassembly Rules**: How to construct responses using captured content
- **Synonyms**: Alternative words that map to the same keyword
- **Memory**: Previous responses stored for context

## Development

### Adding New Rules

To extend Eliza's capabilities:

1. Add keywords in the script file with `key:` entries
2. Define decomposition patterns with `decomp:` entries
3. Create reassembly templates with `reasmb:` entries
4. Test patterns using the included test functions

### Code Organization

The modular structure allows for:

- Easy modification of specific components
- Independent testing of individual modules
- Clear separation of concerns
- Maintainable codebase following JavaScript best practices

## Browser Compatibility

This implementation works in all modern web browsers that support:
- ES6 classes
- Arrow functions
- Template literals
- Array methods

## License

This implementation is provided as-is for educational and research purposes. The original Eliza concept and algorithms are in the public domain.

## References

- Weizenbaum, J. (1966). "ELIZA—A Computer Program For the Study of Natural Language Communication Between Man and Machine"
- Original Java implementation by Charles Hayden (Processing ELIZA library)
- Various open-source Eliza implementations
- The classic ELIZA script content included in this implementation