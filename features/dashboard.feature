@dashboard
Feature: OrangeHRM Dashboard
  As a logged-in user
  I want to interact with the Dashboard
  So that I can navigate and use quick launch features

  Background:
    Given I am logged in as "Admin" with password "admin123"
    And I am on the Dashboard page

  @smoke @positive
  Scenario: Dashboard displays correctly after login
    Then the Dashboard header should be visible
    And the sidebar menu should be visible
    And the user dropdown should show the logged-in username

  @positive
  Scenario: Verify quick launch widgets are present
    Then the quick launch section should have at least 6 widgets

  @positive
  Scenario: Navigate to Employee List via sidebar
    When I click "PIM" in the sidebar
    Then I should be on the Employee List page

  @positive
  Scenario: Logout from Dashboard
    When I click the user dropdown
    And I click Logout
    Then I should be redirected to the login page
