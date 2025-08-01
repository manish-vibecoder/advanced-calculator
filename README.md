# Advanced Calculator

A modern, feature-rich calculator application built with Python Flask backend and responsive web frontend.

## Features

### Basic Operations
- Addition (+)
- Subtraction (−)
- Multiplication (×)
- Division (÷)
- Decimal number support

### Advanced Operations
- Power (x^y)
- Square root (√)
- Percentage (%)
- Sign toggle (±)

### User Interface
- Modern, responsive design
- Gradient background with glassmorphism effect
- Hover animations and visual feedback
- Keyboard shortcuts support
- Calculation history with timestamps
- Error handling and validation

### Keyboard Shortcuts
- **Numbers (0-9)**: Input numbers
- **+, -, *, /**: Basic operations
- **Enter or =**: Calculate result
- **Escape**: Clear all
- **Backspace**: Delete last digit
- **. (period)**: Decimal point

## Installation and Setup

### Prerequisites
- Python 3.7 or higher
- pip (Python package installer)

### Installation Steps

1. **Clone or download the project files**

2. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

3. **Run the application**
   ```bash
   python app.py
   ```

4. **Open your web browser and navigate to:**
   ```
   http://localhost:5000
   ```

## File Structure

```
Calculator/
├── app.py                 # Flask backend application
├── requirements.txt       # Python dependencies
├── README.md             # This file
├── templates/
│   └── index.html        # Main HTML template
└── static/
    ├── css/
    │   └── style.css     # Styling and responsive design
    └── js/
        └── calculator.js # Frontend JavaScript logic
```

## API Endpoints

### POST /calculate
Performs calculations with the provided operation and numbers.

**Request Body:**
```json
{
    "operation": "add|subtract|multiply|divide|power|sqrt|percentage",
    "num1": 10,
    "num2": 5
}
```

**Response:**
```json
{
    "result": 15
}
```

**Error Response:**
```json
{
    "error": "Error message"
}
```

## Technical Details

### Backend (Python/Flask)
- **Calculator Class**: Encapsulates all mathematical operations
- **Error Handling**: Validates input and handles division by zero, negative square roots
- **RESTful API**: Clean separation between frontend and backend
- **Modular Design**: Easy to extend with new operations

### Frontend (HTML/CSS/JavaScript)
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Modern UI**: Gradient backgrounds, button animations, and glassmorphism effects
- **State Management**: Proper handling of calculator state and user interactions
- **Async Operations**: Non-blocking API calls to backend
- **History Feature**: Tracks and displays calculation history

## Browser Compatibility
- Chrome (recommended)
- Firefox
- Safari
- Edge

## Development

### Adding New Operations
1. Add the mathematical function to the `Calculator` class in `app.py`
2. Add the operation handling in the `/calculate` route
3. Update the frontend JavaScript to include the new operation
4. Add a button in the HTML template if needed

### Customization
- **Colors**: Modify the CSS gradient and color variables in `style.css`
- **Layout**: Adjust the grid layout in the `.buttons` class
- **Operations**: Add new mathematical functions following the existing pattern

## Troubleshooting

### Common Issues
1. **Port already in use**: Change the port in `app.py` from 5000 to another number
2. **Flask not found**: Make sure you've installed the requirements with `pip install -r requirements.txt`
3. **Static files not loading**: Ensure the file structure matches exactly as shown above

### Error Messages
- **"Cannot divide by zero"**: Division by zero attempted
- **"Cannot calculate square root of negative number"**: Negative input for square root
- **"Network error"**: Backend server not running or connection issue

## License
This project is open source and available under the MIT License.

## Contributing
Feel free to fork this project and submit pull requests for improvements or bug fixes. 