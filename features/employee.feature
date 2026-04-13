@employee
Feature: OrangeHRM Employee Management
  As an HR admin
  I want to manage employees
  So that I can add, search, and view employee records

  Background:
    Given I am logged in as "Admin" with password "admin123"
    And I am on the Employee List page

  @smoke @positive
  Scenario: Employee List page loads correctly
    Then the Employee List header should be visible
    And the Add button should be visible
    And the employee table should be displayed

  @positive
  Scenario: Add a new employee
    When I click the Add Employee button
    And I fill in the employee details:
      | firstName | middleName | lastName  |
      | John      | Michael    | Doe       |
    And I save the employee
    Then I should see a success message

  @positive
  Scenario: Search for an existing employee by name
    When I search for employee by name "Admin"
    Then the search results should be displayed
    And at least 1 employee record should be shown

  @negative
  Scenario: Search for a non-existent employee
    When I search for employee by name "NonExistentXYZ123"
    Then I should see "No Records Found"

  @positive
  Scenario Outline: Search employees with different names
    When I search for employee by name "<name>"
    Then the search results should be displayed

    Examples:
      | name  |
      | Admin |
      | a     |
