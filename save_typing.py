import sys
import os

def main():
    if len(sys.argv) < 2:
        return

    data = sys.argv[1]
    
    # Ensure the logs directory exists
    log_dir = os.path.join(os.path.dirname(__file__), '..', 'logs')
    if not os.path.exists(log_dir):
        os.makedirs(log_dir)
        
    log_file = os.path.join(log_dir, 'keystrokes.txt')
    
    with open(log_file, 'a', encoding='utf-8') as f:
        # Handle special characters or formatting if needed
        if data == 'Enter':
            f.write('\n')
        elif data == 'Space' or data == ' ':
            f.write(' ')
        elif len(data) > 1:
            # Special keys like Backspace, Shift, etc.
            f.write(f'[{data}]')
        else:
            f.write(data)

if __name__ == "__main__":
    main()
