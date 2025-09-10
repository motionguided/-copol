# server_code/data_files_analyzer.py
"""
Data Files Content Analyzer - Demonstrates AI's ability to read and analyze Data Files content
This shows how AI can access the actual JS library files stored in Data Files
"""

import anvil.media
import anvil.server
import re
from typing import Dict, List, Any

@anvil.server.callable
def read_data_file_content(filename: str) -> str:
    """
    Read the actual content of a file stored in Data Files
    This allows AI to analyze the full content of JS libraries
    """
    try:
        # Get the file content from Data Files
        file_content = anvil.media.from_file(filename)
        return file_content
    except Exception as e:
        return f"Error reading {filename}: {str(e)}"

@anvil.server.callable
def analyze_gsap_content() -> Dict[str, Any]:
    """
    Analyze the actual GSAP library content from Data Files
    This demonstrates AI's ability to read and understand JS library internals
    """
    try:
        gsap_content = anvil.media.from_file("gsap.min.js")
        
        # Analyze the content
        analysis = {
            "file_size": len(gsap_content),
            "contains_timeline": "Timeline" in gsap_content,
            "contains_tween": "Tween" in gsap_content,
            "contains_plugins": "Plugin" in gsap_content,
            "version_info": extract_version_info(gsap_content),
            "available_methods": extract_methods(gsap_content),
            "plugin_list": extract_plugins(gsap_content)
        }
        
        return analysis
    except Exception as e:
        return {"error": str(e)}

@anvil.server.callable
def extract_gsap_api_methods() -> List[str]:
    """
    Extract all available GSAP API methods from the actual library
    This allows AI to understand the full API surface
    """
    try:
        gsap_content = anvil.media.from_file("gsap.min.js")
        
        # Extract method names using regex patterns
        methods = []
        
        # Look for common GSAP method patterns
        method_patterns = [
            r'\.(to|from|fromTo|set|call|stagger|timeline|tween)',
            r'\.(fadeIn|fadeOut|slideIn|slideOut|scale|rotate)',
            r'\.(ease|duration|delay|repeat|yoyo)',
            r'\.(play|pause|reverse|restart|kill)'
        ]
        
        for pattern in method_patterns:
            matches = re.findall(pattern, gsap_content)
            methods.extend(matches)
        
        return list(set(methods))  # Remove duplicates
    except Exception as e:
        return [f"Error: {str(e)}"]

@anvil.server.callable
def refactor_js_to_python(js_code: str) -> str:
    """
    Refactor JavaScript code to Python equivalent
    This demonstrates AI's ability to convert JS logic to Python
    """
    # This is a simplified example - AI could do much more sophisticated refactoring
    python_equivalent = f"""
# Refactored Python equivalent of JS code:
# Original JS: {js_code}

def execute_animation():
    # AI can analyze the JS code and create Python equivalent
    pass
"""
    return python_equivalent

@anvil.server.callable
def analyze_all_libraries() -> Dict[str, Any]:
    """
    Analyze all JavaScript libraries stored in Data Files
    This gives AI complete visibility into all available libraries
    """
    libraries = ["gsap.min.js", "phaser.min.js", "three.min.js", "chart.min.js"]
    analysis = {}
    
    for lib in libraries:
        try:
            content = anvil.media.from_file(lib)
            analysis[lib] = {
                "size": len(content),
                "has_jquery": "jQuery" in content or "$" in content,
                "has_es6": "=>" in content or "const " in content,
                "has_typescript": "interface " in content or "type " in content,
                "main_functions": extract_main_functions(content)
            }
        except Exception as e:
            analysis[lib] = {"error": str(e)}
    
    return analysis

def extract_version_info(content: str) -> str:
    """Extract version information from library content"""
    version_patterns = [
        r'version["\']?\s*:\s*["\']?([0-9.]+)',
        r'v([0-9.]+)',
        r'Version\s+([0-9.]+)'
    ]
    
    for pattern in version_patterns:
        match = re.search(pattern, content, re.IGNORECASE)
        if match:
            return match.group(1)
    
    return "Version not found"

def extract_methods(content: str) -> List[str]:
    """Extract method names from library content"""
    # Look for function definitions and method calls
    method_pattern = r'\.([a-zA-Z_][a-zA-Z0-9_]*)\s*[=:]'
    methods = re.findall(method_pattern, content)
    return list(set(methods))[:20]  # Return first 20 unique methods

def extract_plugins(content: str) -> List[str]:
    """Extract plugin names from library content"""
    plugin_pattern = r'(ScrollTrigger|MorphSVG|DrawSVG|MotionPath)'
    plugins = re.findall(plugin_pattern, content)
    return list(set(plugins))

def extract_main_functions(content: str) -> List[str]:
    """Extract main function names from library content"""
    # Look for function declarations
    func_pattern = r'function\s+([a-zA-Z_][a-zA-Z0-9_]*)'
    functions = re.findall(func_pattern, content)
    return list(set(functions))[:10]  # Return first 10 unique functions
