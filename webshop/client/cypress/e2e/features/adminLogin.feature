Feature: Admin login
  As an admin
  I want to log in from the shop
  So that I can manage the products in the Admin Panel

  Scenario: Opening the login modal when not logged in
    Given I am not logged in
    And I am on the shop page
    When I click on Admin
    Then I see the login modal

  Scenario: Going straight to the Admin Panel when already logged in
    Given I am logged in
    And I am on the shop page
    When I click on Admin
    Then I see the Admin Panel

  Scenario: Logging in with correct credentials
    Given the login modal is open
    When I log in with correct credentials
    Then I see the Admin Panel

  Scenario Outline: Leaving a required field empty
    Given the login modal is open
    When I leave the <field> field empty
    Then I see the message "<message>" under the <field> field

    Examples:
      | field    | message              |
      | email    | Email is required    |
      | password | Password is required |

  Scenario: Logging in with wrong credentials
    Given the login modal is open
    When I log in with wrong credentials
    Then I see the message "Invalid login credentials" at the top of the modal

  Scenario Outline: Login fails because of a <problem>
    Given the login modal is open
    And there is a <problem>
    When I log in with correct credentials
    Then I see the message "Something went wrong. Please try again." at the top of the modal

    Examples:
      | problem       |
      | network error |
      | server error  |

  Scenario: Seeing that I am not logged in
    Given I am not logged in
    And I am on the shop page
    Then the Admin link shows "Admin(Not logged in)"

  Scenario: Seeing that I am logged in
    Given I am logged in
    And I am on the shop page
    Then the Admin link shows "Admin(Logged in)"

  Scenario: Seeing the log out option when in the Admin Panel
    Given I am logged in
    And I am in the Admin Panel
    Then the Admin link shows "Admin(Log out)"

  Scenario: Logging out from the Admin Panel
    Given I am logged in
    And I am in the Admin Panel
    When I click on Admin
    Then I am logged out and sent to the shop page
    And the Admin link shows "Admin(Not logged in)"
    
  Scenario: Being sent back to the shop when going directly to the Admin Panel without being logged in
    Given I am not logged in
    When I go directly to the Admin Panel
    Then I am sent back to the shop page
    And I do not see the Admin Panel
