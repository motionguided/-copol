# server_code/phaser_wrappers.py
"""
Phaser.js Wrapper Functions - AI Accessible Development Files
Provides Python interfaces for Phaser game development
"""

import anvil.server
from typing import Dict, List, Tuple

@anvil.server.callable
def create_game_config(width: int = 800, height: int = 600, scene_name: str = "MainScene"):
    """
    Create a Phaser game configuration
    
    Args:
        width: Game canvas width
        height: Game canvas height  
        scene_name: Name of the main scene
    
    Returns:
        dict: Phaser game configuration
    """
    if width <= 0 or height <= 0:
        raise ValueError("Width and height must be positive")
    
    return {
        "type": "Phaser.Game",
        "config": {
            "width": width,
            "height": height,
            "scene": scene_name,
            "physics": {
                "default": "arcade",
                "arcade": {
                    "gravity": {"y": 300},
                    "debug": False
                }
            }
        }
    }

@anvil.server.callable
def create_sprite_config(x: float, y: float, texture: str, scale: float = 1.0):
    """
    Create a sprite configuration for Phaser
    
    Args:
        x: X position
        y: Y position
        texture: Texture key
        scale: Scale factor
    
    Returns:
        dict: Sprite configuration
    """
    return {
        "type": "sprite",
        "x": x,
        "y": y, 
        "texture": texture,
        "scale": scale
    }

@anvil.server.callable
def create_physics_body_config(body_type: str = "dynamic", 
                             bounce: float = 0.2, 
                             friction: float = 0.8):
    """
    Create physics body configuration
    
    Args:
        body_type: 'dynamic', 'static', or 'kinematic'
        bounce: Bounce coefficient (0-1)
        friction: Friction coefficient (0-1)
    
    Returns:
        dict: Physics body configuration
    """
    valid_types = ["dynamic", "static", "kinematic"]
    if body_type not in valid_types:
        raise ValueError(f"Body type must be one of: {valid_types}")
    
    return {
        "type": "physics_body",
        "body_type": body_type,
        "bounce": bounce,
        "friction": friction
    }

@anvil.server.callable
def get_game_presets():
    """Get predefined game configurations - easily modifiable by AI"""
    return {
        "platformer": {
            "width": 800,
            "height": 600,
            "physics": {
                "gravity": {"y": 500},
                "debug": False
            },
            "scenes": ["MainMenu", "GameScene", "GameOver"]
        },
        "top_down": {
            "width": 1024,
            "height": 768,
            "physics": {
                "gravity": {"y": 0},
                "debug": False
            },
            "scenes": ["MainMenu", "GameScene"]
        },
        "puzzle": {
            "width": 600,
            "height": 600,
            "physics": {
                "gravity": {"y": 0},
                "debug": False
            },
            "scenes": ["PuzzleScene"]
        }
    }
