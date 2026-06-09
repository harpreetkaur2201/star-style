# Rating System App (React)

This is a simple React application. It allows users to rate an image using a 5-star rating system and view their selection inside a dialog box.

## Live Link [Rating Time](https://harpreetkaur2201.github.io/RatingStar/)

## Features

- 5-star rating system using React Icons
- Dynamic rating text (Bad → Excellent)
- Clickable stars using components and props

## Components Used

### 1. StarRating
- Displays image
- Handles rating logic using `useState`
- Generates stars using `map()`
- Shows rating text based on selection

### 2. Star
- Single star component
- Uses `FaStar` from `react-icons`
- Changes color based on selection

##  How It Works

1. User clicks on stars to set rating
2. Rating text updates automatically
3. User clicks "View Rating" button
4. Dialog box opens showing rating summary
5. User clicks "Close" to exit dialog
