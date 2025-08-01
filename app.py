from flask import Flask, render_template, request, jsonify
import math

app = Flask(__name__)

class Calculator:
    """Calculator class with basic arithmetic operations"""
    
    @staticmethod
    def add(a, b):
        return a + b
    
    @staticmethod
    def subtract(a, b):
        return a - b
    
    @staticmethod
    def multiply(a, b):
        return a * b
    
    @staticmethod
    def divide(a, b):
        if b == 0:
            raise ValueError("Cannot divide by zero")
        return a / b
    
    @staticmethod
    def power(a, b):
        return a ** b
    
    @staticmethod
    def square_root(a):
        if a < 0:
            raise ValueError("Cannot calculate square root of negative number")
        return math.sqrt(a)
    
    @staticmethod
    def percentage(a, b):
        return (a * b) / 100

# Initialize calculator instance
calc = Calculator()

@app.route('/')
def index():
    """Serve the main calculator page"""
    return render_template('index.html')

@app.route('/calculate', methods=['POST'])
def calculate():
    """Handle calculation requests"""
    try:
        data = request.get_json()
        operation = data.get('operation')
        num1 = float(data.get('num1', 0))
        num2 = float(data.get('num2', 0)) if data.get('num2') is not None else None
        
        result = None
        
        # Perform calculation based on operation
        if operation == 'add':
            result = calc.add(num1, num2)
        elif operation == 'subtract':
            result = calc.subtract(num1, num2)
        elif operation == 'multiply':
            result = calc.multiply(num1, num2)
        elif operation == 'divide':
            result = calc.divide(num1, num2)
        elif operation == 'power':
            result = calc.power(num1, num2)
        elif operation == 'sqrt':
            result = calc.square_root(num1)
        elif operation == 'percentage':
            result = calc.percentage(num1, num2)
        else:
            return jsonify({'error': 'Invalid operation'}), 400
        
        return jsonify({'result': result})
    
    except ValueError as e:
        return jsonify({'error': str(e)}), 400
    except Exception as e:
        return jsonify({'error': 'An error occurred during calculation'}), 500

@app.route('/history')
def get_history():
    """Get calculation history (placeholder for future enhancement)"""
    return jsonify({'history': []})

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000) 