@login
Feature: OrangeHRM Login
  As a user
  I want to login to OrangeHRM
  So that I can access the system

  Background:
    Given I am on the OrangeHRM login page

  @smoke @positive
  Scenario: Successful login with valid credentials
    When I enter username "Admin"
    And I enter password "admin123"
    And I click the Login button
    Then I should be redirected to the Dashboard
    And the Dashboard header should be visible

  @negative
  Scenario: Login with invalid credentials
    When I enter username "wrongUser"
    And I enter password "wrongPass"
    And I click the Login button
    Then I should see an error message "Invalid credentials"

  @negative
  Scenario: Login with empty username
    When I enter password "admin123"
    And I click the Login button
    Then I should see a username validation error

  @negative
  Scenario: Login with empty password
    When I enter username "Admin"
    And I click the Login button
    Then I should see a password validation error

  @negative
  Scenario: Login with both fields empty
    When I click the Login button
    Then I should see 2 validation errors

  @security
  Scenario: Password field should be masked
    Then the password field type should be "password"

  @smoke
  Scenario Outline: Login with multiple invalid credentials
    When I enter username "<username>"
    And I enter password "<password>"
    And I click the Login button
    Then I should see an error message "Invalid credentials"

    Examples:
      | username   | password    |
      | Admin      | wrongPass   |
      | wrongUser  | admin123    |
      | wrongUser  | wrongPass   |
