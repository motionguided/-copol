# server_code/gsap_wrappers.py
"""
GSAP Animation Wrappers - AI Accessible Development Files
These functions act as proxies to the actual GSAP library stored in Data Files
"""

import anvil.media
import anvil.server

@anvil.server.callable
def get_gsap_library_url():
    """Proxy function to get GSAP library URL from Data Files"""
    return anvil.media.from_file("gsap.min.js")

@anvil.server.callable
def create_fade_in_animation(element_id, duration=1.0, delay=0):
    """
    AI-friendly wrapper for GSAP fade-in animation
    
    Args:
        element_id: DOM element ID to animate
        duration: Animation duration in seconds
        delay: Delay before animation starts
    
    Returns:
        dict: Animation configuration for client-side execution
    """
    # Server-side validation
    if duration <= 0:
        raise ValueError("Duration must be positive")
    
    if delay < 0:
        raise ValueError("Delay cannot be negative")
    
    # Return animation config that client will execute
    return {
        "type": "fade_in",
        "target": element_id,
        "duration": duration,
        "delay": delay,
        "ease": "power2.out"
    }

@anvil.server.callable
def create_timeline_animation(animations):
    """
    Create a complex timeline animation sequence
    
    Args:
        animations: List of animation objects
    
    Returns:
        dict: Timeline configuration
    """
    # Server-side validation and processing
    validated_animations = []
    
    for anim in animations:
        if anim.get("type") not in ["fade_in", "slide_in", "scale_up"]:
            raise ValueError(f"Unknown animation type: {anim.get('type')}")
        
        validated_animations.append({
            "type": anim["type"],
            "target": anim["target"],
            "duration": anim.get("duration", 1.0),
            "delay": anim.get("delay", 0),
            "ease": anim.get("ease", "power2.out")
        })
    
    return {
        "type": "timeline",
        "animations": validated_animations,
        "total_duration": sum(a["duration"] for a in validated_animations)
    }

@anvil.server.callable
def get_animation_presets():
    """Get predefined animation presets - easily modifiable by AI"""
    return {
        "hero_entrance": {
            "type": "timeline",
            "animations": [
                {"type": "fade_in", "target": ".hero-title", "duration": 1.2},
                {"type": "slide_in", "target": ".hero-subtitle", "duration": 0.8, "delay": 0.3},
                {"type": "scale_up", "target": ".hero-button", "duration": 0.6, "delay": 0.6}
            ]
        },
        "card_hover": {
            "type": "scale_up",
            "target": ".card",
            "duration": 0.3,
            "ease": "back.out(1.7)"
        }
    }
