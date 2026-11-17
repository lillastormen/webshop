Feature: Admin category management
  As an admin
  I want to manage the product categories
  So that the products in the shop are organized in the correct categories

  Background: 
    Given the shop has categories and products

  Scenario: Going to the category page from the Admin Panel
    Given I am logged in
    And I am in the Admin Panel
    When I click on Manage Categories
    Then I see the category management page

  Scenario: Seeing the existing categories
    Given I am logged in
    And I am on the category management page
    Then I see these categories:
      | name        |
      | Clothing    |
      | Electronics |
      | Beauty      |
      | Sports      |

  Scenario: Adding a new category
    Given I am logged in
    And I am on the category management page
    When I add a category named "Books"
    Then I see the category "Books" in the list

  Scenario: Editing a category
    Given I am logged in
    And I am on the category management page
    When I rename the category from "Beauty" to "Health & Beauty"
    Then I see the category "Health & Beauty" in the list
    And I do not see the category "Beauty" in the list

  Scenario: Deleting a category without products
    Given I am logged in
    And I am on the category management page
    When I delete the category "Sports"
    Then I do not see the category "Sports" in the list

  Scenario: Trying to delete a category with products
    Given I am logged in
    And I am on the category management page
    When I try to delete the category "Electronics"
    Then I see the message "Products exist in this category. Category can not be deleted" at the top of the page
    And I see the category "Electronics" in the list

  Scenario: Adding a category that already exists
    Given I am logged in
    And I am on the category management page
    When I add a category named "Clothing"
    Then I see the message "Category already exists" in the category form

  Scenario: Svaing a category without a name
    Given I am logged in
    And I am on the category management page
    When I add a category without a name
    Then I see the message "Name is required" under the category form field

  Scenario: Seeing the log out option on the category page
    Given I am logged in
    And I am on the category management page
    Then The Admin link shows "Admin(Log out)"

  Scenario: Being sent back to the Shop page when going directly to the Category management page without being logged in
   Given I am not logged in
   When I go directly to the category management page
   Then I am sent back to the Shop page