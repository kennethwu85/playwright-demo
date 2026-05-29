# Login

<!-- status: pending -->
<!-- generated:  -->

## Page
`/login`

## Scenarios

### Successful login with valid credentials

A user lands on the login page, enters a valid email and password, clicks the login button, and is redirected to the dashboard. The dashboard should display the user's name.

### Login fails with wrong password

A user enters a valid email but an incorrect password and submits the form. They should stay on the login page and see an error message indicating the credentials are invalid.

### Login form validation — empty fields

A user clicks the login button without filling in either field. Inline validation messages should appear for both the email and password fields, and no network request should be made.
