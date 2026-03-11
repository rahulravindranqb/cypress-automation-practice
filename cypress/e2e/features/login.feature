Feature: Login functionality

    Scenario: Login with valid credentials
        Given I navigate to the login page
        When I log in with username "standard_user" and password "secret_sauce"
        Then I should be redirected to the inventory page
        And the header and footer should be visible

    Scenario Outline: Login with Invalid Credentials
        Given I navigate to the login page
        When I log in with username "<username>" and password "<password>"
        Then I should see a locked out or invalid credentials error message