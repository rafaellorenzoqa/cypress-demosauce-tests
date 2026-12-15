## Empty username: add a row to your existing Examples table. It needs no new code. Done
## Logout: log in successfully, open the menu, log out, and confirm you're back on the login page. Done
## Access without logging in: go straight to /inventory.html without a session and check what the app does. Find out what the real behavior is before you write the expected result.
## Add an item to the cart: this connects to your earlier cart tests and would need a few new steps.


Feature: Login

    Scenario: Login success with valid credentials
        Given I am on the login page
        When I log in with the username "standard_user" and the password "secret_sauce"
        Then I should be taken to the Products page


    Scenario Outline: Login fails with invalid credentials
        Given I am on the login page
        When I log in with the username "<username>" and the password "<password>"
        Then I should see the error message "<message>"

        Examples:
            | username        | password       | message                                                                   |
            | locked_out_user | secret_sauce   | Epic sadface: Sorry, this user has been locked out.                       |
            | standard_user   | wrong_password | Epic sadface: Username and password do not match any user in this service |
            | standard_user   |                | Epic sadface: Password is required                                        |
            |                 | secret_sauce   | Epic sadface: Username is required                                        |
            |                 |                | Epic sadface: Username is required                                        |
            | wrong_user      | secret_sauce   | Epic sadface: Username and password do not match any user in this service |

    
    Scenario: Logout succesfully
        Given I am on the Products page
        When I log out
        Then I should be taken back to the login screen


    Scenario: User should not be allowed to access paths without validation
        Given I am on the login page
        When I try to access the path "/inventory.html" without validation
        Then I should see the error message "Epic sadface: You can only access '/inventory.html' when you are logged in."