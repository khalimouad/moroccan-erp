# Bugfix Requirements Document

## Introduction

The inventory product detail page (`app/(app)/inventory/products/[id]/page.tsx`) crashes with a `TypeError: _product_stock.reduce is not a function` when attempting to display product information. This occurs because the API returns `stock` as a number (e.g., `stock: 156`), but the page code expects `stock` to be an array of warehouse quantities and attempts to call `.reduce()` on it. This type mismatch causes the application to crash when viewing any product detail page.

## Bug Analysis

### Current Behavior (Defect)

1.1 WHEN the API returns stock as a number (e.g., `stock: 156`) THEN the system crashes at line 53 with `TypeError: _product_stock.reduce is not a function`

1.2 WHEN the page attempts to check `product.stock.length` at line 165 THEN the system attempts to access the length property on a number, causing incorrect behavior

1.3 WHEN the page attempts to iterate over `product.stock` with `.map()` at line 175 THEN the system crashes because numbers don't have a map method

### Expected Behavior (Correct)

2.1 WHEN the API returns stock as a number (e.g., `stock: 156`) THEN the system SHALL treat it as the total stock quantity and display it without crashing

2.2 WHEN the API returns stock as an array of warehouse quantities THEN the system SHALL calculate the total by summing all warehouse quantities using reduce

2.3 WHEN displaying the stock breakdown table and stock is a number THEN the system SHALL show a message indicating no warehouse breakdown is available

2.4 WHEN displaying the stock breakdown table and stock is an array THEN the system SHALL display each warehouse entry with its quantity

### Unchanged Behavior (Regression Prevention)

3.1 WHEN stock is provided as an array of warehouse objects THEN the system SHALL CONTINUE TO calculate total stock using reduce and display the warehouse breakdown table

3.2 WHEN stock is undefined or null THEN the system SHALL CONTINUE TO default to 0 for total stock calculations

3.3 WHEN editing product information (name, price, unit, etc.) THEN the system SHALL CONTINUE TO save changes correctly

3.4 WHEN the stock level is below minimum threshold THEN the system SHALL CONTINUE TO display the red warning indicator in the stock progress bar

3.5 WHEN navigating between tabs (info, stock, settings) THEN the system SHALL CONTINUE TO display the correct content for each tab
