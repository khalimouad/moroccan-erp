# Implementation Plan

- [x] 1. Write bug condition exploration test
  - **Property 1: Fault Condition** - Handle Numeric Stock Values
  - **CRITICAL**: This test MUST FAIL on unfixed code - failure confirms the bug exists
  - **DO NOT attempt to fix the test or the code when it fails**
  - **NOTE**: This test encodes the expected behavior - it will validate the fix when it passes after implementation
  - **GOAL**: Surface counterexamples that demonstrate the bug exists
  - **Scoped PBT Approach**: Scope the property to concrete failing cases: products with numeric stock values (0, 156, 9999)
  - Test that the product detail page crashes when rendering products with numeric stock (from Fault Condition in design)
  - The test assertions should verify: page displays stock value as total stock, shows no warehouse breakdown message, and doesn't crash
  - Run test on UNFIXED code
  - **EXPECTED OUTCOME**: Test FAILS with TypeError (e.g., "_product_stock.reduce is not a function") - this is correct and proves the bug exists
  - Document counterexamples found to understand root cause (crashes at lines 53, 165, 175)
  - Mark task complete when test is written, run, and failure is documented
  - _Requirements: 2.1, 2.3_

- [x] 2. Write preservation property tests (BEFORE implementing fix)
  - **Property 2: Preservation** - Array Stock Handling
  - **IMPORTANT**: Follow observation-first methodology
  - Observe behavior on UNFIXED code for non-buggy inputs (array stock, null/undefined stock)
  - Write property-based tests capturing observed behavior patterns from Preservation Requirements:
    - Products with array stock show warehouse breakdown table with reduce calculation
    - Products with null/undefined stock default to 0 for total stock
    - Product editing functionality works correctly
    - Tab navigation displays correct content
    - Low stock warning indicator displays when below threshold
  - Property-based testing generates many test cases for stronger guarantees
  - Run tests on UNFIXED code
  - **EXPECTED OUTCOME**: Tests PASS (this confirms baseline behavior to preserve)
  - Mark task complete when tests are written, run, and passing on unfixed code
  - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5_

- [x] 3. Fix for product stock type mismatch

  - [x] 3.1 Update type definition
    - Change stock type from `stock?: { warehouse: string; quantity: number }[]` to `stock?: { warehouse: string; quantity: number }[] | number`
    - This allows stock to be either an array or a number
    - _Bug_Condition: typeof product.stock === 'number' AND product.stock !== undefined AND product.stock !== null_
    - _Expected_Behavior: Page displays numeric stock as total stock without crashing_
    - _Preservation: Array stock continues to use reduce and display warehouse breakdown_
    - _Requirements: 2.1, 2.3, 3.1, 3.2, 3.3, 3.4, 3.5_

  - [x] 3.2 Fix total stock calculation (line 53)
    - Add type guard to check if stock is a number
    - If number: use it directly as totalStock
    - If array: use existing reduce logic
    - If undefined/null: default to 0
    - _Bug_Condition: typeof product.stock === 'number'_
    - _Expected_Behavior: totalStock equals product.stock when stock is a number_
    - _Preservation: Array stock continues to use reduce calculation_
    - _Requirements: 2.1, 3.1_

  - [x] 3.3 Fix stock breakdown table condition (line 165)
    - Add type guard using Array.isArray() before checking length
    - Only display table if stock is an array with elements
    - _Bug_Condition: typeof product.stock === 'number'_
    - _Expected_Behavior: No warehouse breakdown table shown for numeric stock_
    - _Preservation: Array stock continues to display warehouse breakdown table_
    - _Requirements: 2.3, 3.2_

  - [x] 3.4 Add fallback message for numeric stock
    - Update "Aucun stock enregistré" message to handle both empty arrays and numeric stock
    - Display appropriate message when stock is a number (e.g., "Stock total uniquement disponible")
    - _Bug_Condition: typeof product.stock === 'number'_
    - _Expected_Behavior: Informative message shown when no warehouse breakdown available_
    - _Preservation: Empty array stock continues to show "Aucun stock enregistré"_
    - _Requirements: 2.3, 3.2_

  - [x] 3.5 Verify bug condition exploration test now passes
    - **Property 1: Expected Behavior** - Handle Numeric Stock Values
    - **IMPORTANT**: Re-run the SAME test from task 1 - do NOT write a new test
    - The test from task 1 encodes the expected behavior
    - When this test passes, it confirms the expected behavior is satisfied
    - Run bug condition exploration test from step 1
    - **EXPECTED OUTCOME**: Test PASSES (confirms bug is fixed - page renders without crashing)
    - _Requirements: 2.1, 2.3_

  - [x] 3.6 Verify preservation tests still pass
    - **Property 2: Preservation** - Array Stock Handling
    - **IMPORTANT**: Re-run the SAME tests from task 2 - do NOT write new tests
    - Run preservation property tests from step 2
    - **EXPECTED OUTCOME**: Tests PASS (confirms no regressions in array stock handling, null/undefined handling, editing, navigation, and warnings)
    - Confirm all tests still pass after fix (no regressions)
    - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5_

- [x] 4. Checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.
