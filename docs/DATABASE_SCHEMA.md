# Database Schema

## Users_Schema

- _id
- role (customer, admin, delivery partner)
- avatar
- username
- email
- fullname(firstname:,middlename:,lastname:)
- mobile
- password
- address (houseNo:,street:,area:,city:,state:,pincode:,country:)

- isEmailVerified
- isMobileVerified

- refreshToken

- forgotPasswordToken
- forgotPasswordExpiry

- forgotEmailToken
- forgotEmailExpiry


## Products_Schema

- _id
- name
- description
- price
- category
- stock_quantity
- image_url

## Orders_Schema

- _id
- user_id
- products (array of product IDs and quantities)
- total_price
- shipping_address
- billing_address
- payment_method
- order_status (pending, processing, shipped, delivered)
- delivery_partner_id (if assigned)

