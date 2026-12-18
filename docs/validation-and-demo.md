# Validation and demo behavior

## Email field
The email field is required and checked for a basic address structure before the form can continue. Invalid input receives an inline message and an aria-invalid state.

## Password field
The password field requires at least eight characters for this front-end demonstration. The visibility control updates its label, accessible name and pressed state together.

## Submission
A valid submission displays a status message only. No credentials are stored or transmitted. This keeps the exercise safe to run locally without a backend.

## Production follow-up
A production implementation should validate credentials on the server, use secure session handling, apply rate limits, and send password reset links with short-lived tokens.