# Paws & Care

A mobile volunteer scheduling and cat care management application developed as part of the Product Design coursework at Savonia University of Applied Sciences.

## Project Overview

Paws & Care addresses volunteer coordination challenges in a small cat shelter with approximately 40 volunteers and 30 cats. The application aims to improve shift scheduling, reduce staffing gaps, prevent unsuitable activity assignments and provide volunteers with relevant animal care information.

## Key Features

- Seven-day volunteer shift schedule
- Volunteer profile selection
- Personal dashboard and staffing statistics
- Shift booking and cancellation
- Unfilled shift identification
- Duplicate booking and capacity validation
- Medication training and driver eligibility checks
- Cat care and handling instructions
- Veterinary appointment and transportation details
- Accessible interface with scalable text and labelled navigation

## Application Screens

| Screen | Description |
|---|---|
| Dashboard | Displays volunteer profiles, upcoming assignments, staffing statistics and unfilled shifts. |
| Shift Schedule | Displays daily activities, staffing capacity and personal shift assignments. |
| Activity Details | Provides responsibilities, cat care instructions, eligibility requirements and booking controls. |

## Technologies Used

- React Native
- Expo
- JavaScript
- React Navigation
- Expo Vector Icons
- React Hooks
- Node.js Test Runner

## Installation and Running

### Prerequisites

- Node.js
- npm
- Expo Go installed on an Android or iOS device

### Installation

Clone the repository and navigate to the project directory.

Install the dependencies:

`npm ci`

Start the Expo development server:

`npx expo start`

Scan the displayed QR code using Expo Go on Android or the Camera application on iOS.

## Project Structure

```text
paws-care/
├── App.js
├── app.json
├── assets/
├── src/
│   ├── components/
│   ├── data/
│   ├── screens/
│   ├── theme/
│   └── utils/
├── tests/
│   └── booking.test.mjs
├── package.json
├── package-lock.json
└── README.md
```

## Testing and Evaluation

The application was evaluated through functional testing, requirements verification, accessibility checks and simulated persona walkthroughs.

| Evaluation | Result |
|---|---|
| Requirements fully verified | 18 of 19 |
| Requirements partially verified | 1 of 19 |
| Simulated persona walkthroughs | 5 |
| Persona walkthrough checks | 48 of 48 passed |
| iOS functional testing | Passed |
| Android functional testing | Passed |
| Duplicate booking automated test | Passed |
| iOS enlarged text testing | Passed at 178.6% font scaling |

To execute the automated booking test:

`node --test tests/booking.test.mjs`

## Prototype Limitations

- The application uses predefined volunteer profiles and sample activity data.
- Booking changes are stored in local application state and reset when the application restarts.
- No backend, database, authentication or real-time synchronisation is implemented.
- Persona walkthroughs were simulated rather than conducted with actual shelter volunteers.
- Native operating-system control dimensions were not independently measured.
- Enlarged text testing was performed on iOS but not on Android.

## Future Improvements

- Backend and persistent database integration
- Secure volunteer authentication
- Real-time shift synchronisation
- Notifications for unfilled shifts and upcoming activities
- Coordinator administration features
- Usability testing with actual shelter volunteers

## Application Screenshots

### iOS Interface

| Dashboard | Shift Schedule |
|---|---|
| ![Dashboard](screenshots/IOS_dashboard.jpeg) | ![Shift Schedule](screenshots/IOS_shift_schedule.jpeg) |

### Android Interface

| Dashboard | Shift Schedule |
|---|---|
| ![Dashboard](screenshots/Android_dashboard.jpeg) | ![Shift Schedule](screenshots/Android_shift.jpeg) |

### Activity Details

| Activity Details | Additional Activity Information |
|---|---|
| ![Activity Details](screenshots/activity_details_1.jpeg) | ![Activity Information](screenshots/activity_details_2.jpeg) |

### Booking and Eligibility Validation

| Successful Booking | Unauthorised Shift |
|---|---|
| ![Successful Booking](screenshots/sucessful_booking.jpeg) | ![Unauthorised Shift](screenshots/Unauthorised_shifr.jpeg) |

### Accessibility Testing

| Enlarged Text - Example 1 | Enlarged Text - Example 2 |
|---|---|
| ![Accessibility](screenshots/accessibility_1.jpeg) | ![Accessibility](screenshots/accessibility_1b.jpeg) |


## Author

**Naimot Yekini**

Bachelor of Engineering — Information Technology (Internet of Things)

Savonia University of Applied Sciences

December 2026

## Project Status

Functional academic prototype developed for educational purposes.