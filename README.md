# MTM6302_010_HabitQuest

# Habit Quest

Habit Quest is a gamified habit-tracking web application designed to help users build and maintain better daily habits. Users can create habits, organize them into categories, complete daily quests, earn XP, level up, and build consecutive-day streaks.

The application uses HTML, CSS, and JavaScript, with Local Storage used to save the user's habits and progress between sessions.

## Features

* Create new habits
* Edit existing habits
* Delete habits
* Mark habits as completed
* Undo a completed habit for the current day
* Earn XP when completing habits
* Level up after earning enough XP
* Track consecutive-day habit streaks
* Organize habits into categories
* Filter habits by category
* Save habits and player progress using Local Storage
* Responsive layout for desktop and mobile devices
* No page refreshes required when interacting with the application

## Technologies Used

### HTML

HTML is used to create the structure of the application, including:

* Header and player information
* XP and level display
* Habit list
* Category filters
* Add/edit habit form
* Modal window

### CSS

CSS is used to create the visual design and responsive layout.

The application includes:

* Dark-themed interface
* Responsive design
* Cards for individual habits
* XP progress bar
* Level indicator
* Buttons and interactive states
* Mobile-friendly layouts
* Modal form for creating and editing habits

### JavaScript

JavaScript handles the application's functionality and user interactions.

JavaScript is responsible for:

* Creating habits
* Editing habits
* Deleting habits
* Completing habits
* Calculating XP
* Leveling up the player
* Tracking streaks
* Filtering habits
* Opening and closing the modal
* Updating the interface dynamically
* Saving and loading information from Local Storage

## XP and Level System

Each habit has an XP reward based on its difficulty.

The available XP rewards are:

* 10 XP — Easy
* 20 XP — Medium
* 30 XP — Hard
* 50 XP — Epic

The player needs 100 XP to reach the next level.

When the player reaches 100 XP, their level increases and the remaining XP carries over toward the next level.

For example:

If the player has 90 XP and completes a 30 XP habit:

```text
90 + 30 = 120 XP
```

The player becomes Level 2 with 20 XP toward Level 3.

## Habit Streaks

Habit Quest tracks how many consecutive days a habit has been completed.

When a habit is completed:

* If it was completed yesterday, the streak increases.
* If it was not completed yesterday, the streak starts at 1.
* A habit can only award XP once per day.
* Completing the same habit again on the same day does not award additional XP.

The current streak is displayed next to each habit with a fire icon.

## Categories

Users can organize habits into four categories:

* Health
* Study
* Fitness
* Personal

The category filters allow users to quickly display habits belonging to a specific category.

## Local Storage

Habit Quest uses the browser's Local Storage API to save application data.

Two Local Storage values are used:

```text
habitQuestHabits
habitQuestPlayer
```

`habitQuestHabits` stores information about the user's habits, including their:

* Name
* Category
* XP reward
* Streak
* Last completion date
* Current completion status

`habitQuestPlayer` stores the player's:

* Current XP
* Current level

This allows the user's progress to remain available after closing or refreshing the browser.

## Project Structure

The project uses three main files:

```text
Habit Quest/
│
├── index.html
├── style.css
└── script.js
```

### index.html

Contains the structure and content of the application.

### style.css

Contains the visual styling, layout, and responsive design.

### script.js

Contains the application logic and handles user interactions, XP, levels, streaks, filtering, and Local Storage.

## How to Use

1. Open `index.html` in a web browser.
2. Click **Add Habit**.
3. Enter a habit name.
4. Select a category.
5. Select an XP reward.
6. Click **Save Habit**.
7. Complete the habit using the check button.
8. Earn XP and build your streak.
9. Continue completing habits to level up.
10. Use the category filters to organize and view your quests.

## Resources Used

The project was created using standard web technologies and browser APIs.

Resources used include:

* HTML5
* CSS3
* JavaScript
* Browser Local Storage API
* JavaScript DOM APIs

No external JavaScript libraries or frameworks are required for the application.

## Challenges

One of the main challenges was implementing the XP and level system while making sure XP was only awarded once per day for each habit.

Another challenge was creating the streak system. The application needs to compare the current date with the previous completion date to determine whether the user's streak should continue or reset.

Saving the application's state with Local Storage was another important challenge. Habit information and player progress need to be converted to JSON before being stored and then converted back into JavaScript objects when the application loads.

Creating the responsive layout was also a consideration. The interface needs to remain usable on smaller screens while still providing enough space for habit information and controls.

## Future Improvements

Potential improvements for future versions include:

* Daily quests and bonus XP
* Achievement badges
* More habit categories
* Custom XP values
* Weekly and monthly statistics
* A calendar showing completed habits
* A leaderboard
* More player customization options
* Different themes
* Sound effects and animations when leveling up
* A more detailed statistics dashboard

## Author

Peter Terhune
