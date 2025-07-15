const defaultDarkTheme = {
  dark: true,
  colors: {
    'background': '#121212', // Dark background color
    'surface': '#1E1E1E', // Dark surface color
    'surface-low': '#1B1B1B', // Slightly lighter surface for low priority elements
    'surface-inverse': '#2C2C2C', // For inverted surfaces
    'primary': '#BB86FC', // Brighter primary color for dark mode
    'primary-darken-1': '#3700B3', // Darker version of primary color
    'secondary': '#03DAC6', // Bright secondary color for dark mode
    'secondary-darken-1': '#018786', // Darkened secondary variant
    'error': '#CF6679', // Dark mode error color
    'info': '#2196F3', // Same as light theme, works well on dark
    'success': '#4CAF50', // Same as light theme
    'warning': '#FB8C00', // Same as light theme
  },
  variables: {
    'border-color': '#FFFFFF', // Border color default to contrast with dark background
    'border-opacity': 0.12,
    'high-emphasis-opacity': 0.87,
    'medium-emphasis-opacity': 0.6,
    'disabled-opacity': 0.38,
    'idle-opacity': 0.04,
    'hover-opacity': 0.08, // Slightly increased hover opacity for dark mode
    'focus-opacity': 0.12,
    'selected-opacity': 0.1, // Slight increase for visibility in dark mode
    'activated-opacity': 0.12,
    'pressed-opacity': 0.14, // Pressed elements more visible on dark
    'dragged-opacity': 0.1, // Dragged elements slightly more visible
    'theme-kbd': '#F5F5F5', // Lighter keyboard background for contrast
    'theme-on-kbd': '#000000', // Text on keyboard remains dark
    'theme-code': '#1E1E1E', // Dark code block background
    'theme-on-code': '#FFFFFF', // Light text inside code block for readability
  },
}

export { defaultDarkTheme }
