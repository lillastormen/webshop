Feature: Product category filtering

Background: 
    Given the product catalogue contains products from different categories

Scenario: Filter products by category
    When I select the "Electronics" category
    Then I should see only Electronics products

Scenario: Show all products again
    When I select the "Electronics" category
    And I select the "All categories" option
    Then all products should be displayed

Scenario: Select a category with no products
    When I select the "Sports" category
    Then I should see a message that no products were found