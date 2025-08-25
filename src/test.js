// JavaScript implementation of Eliza chatbot - Test Functions
// Based on the Java version by Charles Hayden

// Test function for pattern matching
function testPatternMatching() {
    console.log('Testing EString.matchA...');

    // Test case 1: "*.*" pattern with "hello" string
    const matches1 = [];
    const result1 = EString.matchA("hello", "*.*", matches1);
    console.log('Test 1 - "*.*" vs "hello":', result1, 'matches:', matches1);

    // Test case 2: "* *" pattern with "hello world" string
    const matches2 = [];
    const result2 = EString.matchA("hello world", "* *", matches2);
    console.log('Test 2 - "* *" vs "hello world":', result2, 'matches:', matches2);

    // Test case 3: Simple pattern
    const matches3 = [];
    const result3 = EString.matchA("hello", "hello", matches3);
    console.log('Test 3 - "hello" vs "hello":', result3, 'matches:', matches3);

    console.log('Pattern matching tests completed.');
}

// Make test functions globally available
window.testPatternMatching = testPatternMatching;