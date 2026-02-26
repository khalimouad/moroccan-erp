# Inventory Product Stock Type Fix - Bugfix Design

## Overview

The product detail page crashes when displaying product information because of a type mismatch between the API response and the page's expectations. The API returns `stock` as a number (e.g., `stock: 156`), but the page code attempts to call array methods like `.reduce()`, `.length`, and `.map()` on it, causing TypeScript runtime errors. The fix will add type guards to handle both number and array stock formats, ensuring the page works correctly regardless of which format the API returns.

## Glossary

- **Bug_Condition (C)**: The condition that triggers the bug - when the API returns stock as a number instead of an array
- **Property (P)**: The desired behavior when stock is a number - the page should display it without crashing
- **Preservation**: Existing array-based stock handling that must remain unchanged by the fix
- **ProductDetailPage**: The component in `app/(app)/inventory/products/[id]/page.tsx` that displays product details
- **totalStock**: The calculated total stock quantity, computed from either a number or by summing array elements
- **stock breakdown table**: The UI table that displays per-warehouse stock quantities (lines 165-183)

## Bug Details

### Fault Condition

The bug manifests when the API returns stock as a number (primitive type) instead of an array of warehouse objects. The page code assumes stock is always an array and attempts to call array methods on it, causing runtime crashes.

**Formal Specification:**
```
FUNCTION isBugCondition(product)
  INPUT: product of type Product
  OUTPUT: boolean
  
  RETURN typeof product.stock === 'number'
         AND product.stock !== undefined
         AND product.stock !== null
END FUNCTION
```

### Examples

- **Example 1**: API returns `{ sku: 'PRD-001', stock: 156, ... }` → Page crashes at line 53 with `TypeError: _product_stock.reduce is not a function`
- **Example 2**: API returns `{ sku: 'PRD-002', stock: 12, ... }` → Page crashes when trying to access `product.stock.length` at line 165
- **Example 3**: API returns `{ sku: 'PRD-003', stock: 0, ... }` → Page crashes when trying to call `product.stock.map()` at line 175
- **Edge Case**: API returns `{ sku: 'PRD-004', stock: null }` → Should default to 0 (existing behavior should be preserved)

## Expected Behavior

### Preservation Requirements

**Unchanged Behaviors:**
- When stock is an array of warehouse objects, the page must continue to calculate total stock using reduce and display the warehouse breakdown table
- When stock is undefined or null, the page must continue to default to 0 for total stock calculations
- When editing product information (name, price, unit, etc.), the page must continue to save changes correctly
- When the stock level is below minimum threshold, the page must continue to display the red warning indicator in the stock progress bar
- When navigating between tabs (info, stock, settings), the page must continue to display the correct content for each tab

**Scope:**
All inputs where stock is NOT a number should be completely unaffected by this fix. This includes:
- Products with stock as an array of warehouse objects
- Products with stock as undefined or null
- All other product properties and page functionality

## Hypothesized Root Cause

Based on the bug description and code analysis, the root cause is clear:

1. **Type Mismatch**: The API route (`app/api/products/[id]/route.ts`) returns stock as a number in demo mode (line 6-7: `stock: 156`, `stock: 12`)

2. **Incorrect Type Assumption**: The page code assumes stock is always an array:
   - Line 53: `product.stock?.reduce((s, w) => s + w.quantity, 0)` - calls reduce on stock
   - Line 165: `product.stock && product.stock.length > 0` - checks length property
   - Line 175: `product.stock.map((s, i) => ...)` - calls map on stock

3. **Missing Type Guards**: The code doesn't check whether stock is a number or array before using array methods

4. **Type Definition Mismatch**: The Product type definition (lines 8-13) declares stock as optional array but doesn't account for the number format

## Correctness Properties

Property 1: Fault Condition - Handle Numeric Stock Values

_For any_ product where stock is a number (typeof product.stock === 'number'), the fixed page SHALL display the stock value as the total stock quantity without crashing, and SHALL show a message indicating no warehouse breakdown is available.

**Validates: Requirements 2.1, 2.3**

Property 2: Preservation - Array Stock Handling

_For any_ product where stock is NOT a number (stock is an array, undefined, or null), the fixed page SHALL produce exactly the same behavior as the original code, preserving the existing total stock calculation using reduce and the warehouse breakdown table display.

**Validates: Requirements 3.1, 3.2, 3.3, 3.4, 3.5**

## Fix Implementation

### Changes Required

**File**: `app/(app)/inventory/products/[id]/page.tsx`

**Function**: `ProductDetailPage` component

**Specific Changes**:

1. **Update Type Definition** (lines 8-13):
   - Change `stock?: { warehouse: string; quantity: number }[]` to `stock?: { warehouse: string; quantity: number }[] | number`
   - This allows stock to be either an array or a number

2. **Fix Total Stock Calculation** (line 53):
   - Add type guard to check if stock is a number
   - If number: use it directly as totalStock
   - If array: use existing reduce logic
   - If undefined/null: default to 0

3. **Fix Stock Breakdown Table Condition** (line 165):
   - Add type guard to check if stock is an array before checking length
   - Only display table if stock is an array with elements

4. **Fix Stock Map Operation** (line 175):
   - This is already guarded by the condition at line 165, so no additional change needed
   - But ensure the condition properly checks Array.isArray(product.stock)

5. **Add Fallback Message** (line 183):
   - Update the "Aucun stock enregistré" message to handle both empty arrays and numeric stock
   - Display appropriate message when stock is a number

## Testing Strategy

### Validation Approach

The testing strategy follows a two-phase approach: first, surface counterexamples that demonstrate the bug on unfixed code, then verify the fix works correctly and preserves existing behavior.

### Exploratory Fault Condition Checking

**Goal**: Surface counterexamples that demonstrate the bug BEFORE implementing the fix. Confirm the root cause analysis.

**Test Plan**: Create test products with numeric stock values and attempt to render the product detail page. Run these tests on the UNFIXED code to observe crashes and confirm the exact failure points.

**Test Cases**:
1. **Numeric Stock Test**: Product with `stock: 156` (will crash at line 53 on unfixed code)
2. **Zero Stock Test**: Product with `stock: 0` (will crash at line 53 on unfixed code)
3. **Large Stock Test**: Product with `stock: 9999` (will crash at line 53 on unfixed code)
4. **Stock Tab Navigation**: Navigate to stock tab with numeric stock (will crash at line 165 on unfixed code)

**Expected Counterexamples**:
- `TypeError: _product_stock.reduce is not a function` at line 53
- `TypeError: Cannot read property 'length' of number` at line 165
- `TypeError: product.stock.map is not a function` at line 175

### Fix Checking

**Goal**: Verify that for all inputs where the bug condition holds (stock is a number), the fixed function produces the expected behavior.

**Pseudocode:**
```
FOR ALL product WHERE isBugCondition(product) DO
  result := renderProductDetailPage(product)
  ASSERT result.totalStock === product.stock
  ASSERT result.noWarehouseBreakdownMessage === true
  ASSERT result.noCrash === true
END FOR
```

### Preservation Checking

**Goal**: Verify that for all inputs where the bug condition does NOT hold (stock is an array, undefined, or null), the fixed function produces the same result as the original function.

**Pseudocode:**
```
FOR ALL product WHERE NOT isBugCondition(product) DO
  ASSERT renderProductDetailPage_original(product) = renderProductDetailPage_fixed(product)
END FOR
```

**Testing Approach**: Property-based testing is recommended for preservation checking because:
- It generates many test cases automatically across the input domain
- It catches edge cases that manual unit tests might miss
- It provides strong guarantees that behavior is unchanged for all non-buggy inputs

**Test Plan**: Observe behavior on UNFIXED code first for array-based stock and null/undefined stock, then write property-based tests capturing that behavior.

**Test Cases**:
1. **Array Stock Preservation**: Verify products with array stock continue to show warehouse breakdown table
2. **Null Stock Preservation**: Verify products with null/undefined stock continue to default to 0
3. **Edit Functionality Preservation**: Verify editing product fields continues to work
4. **Tab Navigation Preservation**: Verify switching between tabs continues to work
5. **Stock Warning Preservation**: Verify low stock warning indicator continues to display correctly

### Unit Tests

- Test rendering with numeric stock values (0, 156, 9999)
- Test rendering with array stock values (empty array, single warehouse, multiple warehouses)
- Test rendering with null/undefined stock
- Test total stock calculation for all stock types
- Test stock breakdown table display logic
- Test tab navigation with different stock types

### Property-Based Tests

- Generate random products with numeric stock and verify page renders without crashing
- Generate random products with array stock and verify warehouse breakdown displays correctly
- Generate random stock values (numbers, arrays, null) and verify total stock calculation is correct
- Test that all product editing operations work regardless of stock type

### Integration Tests

- Test full page load with numeric stock from API
- Test full page load with array stock from API
- Test switching between products with different stock types
- Test editing and saving products with different stock types
- Test stock warning indicator across different stock levels and types
