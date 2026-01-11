# Counter Dashboard

This is a simple JavaScript project that creates a counter dashboard.  
It allows users to:

- Increment the counter
- Decrement the counter
- Reset the counter to zero
- See whether the current number is **positive, negative, or zero**
- Check whether the current number is **even or odd**

## About This Project

This project is part of my daily JavaScript learning practice.  
The counter dynamically updates its status using vanilla JavaScript.  
It’s designed to help understand **DOM manipulation**, **event handling**, and **conditional logic** in JavaScript.

## Features

- Real-time updates when buttons are clicked
- Status indicators for **sign** (positive/negative/zero) and **parity** (even/odd)
- Simple and responsive interface

## Tech Stack

- HTML
- CSS
- JavaScript (Vanilla JS)

## How It Works

The counter is implemented in `script.js` with the following logic:

1. Clicking **Increment** increases the counter by 1.
2. Clicking **Decrement** decreases the counter by 1.
3. Clicking **Reset** sets the counter back to 0.
4. The **sign** and **parity** of the current value are automatically updated using the `updateStatus()` function.

```javascript
function updateStatus() {
  if (countVar > 0) sign.textContent = "Positive";
  else if (countVar < 0) sign.textContent = "Negative";
  else sign.textContent = "Zero";

  parity.textContent = countVar % 2 === 0 ? "Even" : "Odd";
}



This is clear, professional, and explains exactly what your project does, including the JS logic.

If you want, I can also make a **shorter, “portfolio-ready” version** that looks super neat on GitHub with badges and sections for live demo. That way it’s more eye-catching.

Do you want me to do that too?

