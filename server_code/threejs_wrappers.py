# server_code/threejs_wrappers.py
"""
Three.js Wrapper Functions - AI Accessible Development Files
Provides Python interfaces for Three.js 3D graphics
"""

import anvil.server
from typing import Dict, List, Tuple

@anvil.server.callable
def create_scene_config(background_color: str = "#000000", fog_enabled: bool = False):
    """
    Create a Three.js scene configuration
    
    Args:
        background_color: Hex color for background
        fog_enabled: Whether to enable fog
    
    Returns:
        dict: Scene configuration
    """
    return {
        "type": "scene",
        "background": background_color,
        "fog": {
            "enabled": fog_enabled,
            "color": "#ffffff",
            "near": 1,
            "far": 1000
        } if fog_enabled else None
    }

@anvil.server.callable
def create_camera_config(camera_type: str = "perspective", 
                        fov: float = 75, 
                        aspect: float = 16/9,
                        near: float = 0.1, 
                        far: float = 1000):
    """
    Create a camera configuration
    
    Args:
        camera_type: 'perspective' or 'orthographic'
        fov: Field of view (for perspective)
        aspect: Aspect ratio
        near: Near clipping plane
        far: Far clipping plane
    
    Returns:
        dict: Camera configuration
    """
    if camera_type not in ["perspective", "orthographic"]:
        raise ValueError("Camera type must be 'perspective' or 'orthographic'")
    
    return {
        "type": "camera",
        "camera_type": camera_type,
        "fov": fov,
        "aspect": aspect,
        "near": near,
        "far": far
    }

@anvil.server.callable
def create_mesh_config(geometry_type: str = "box",
                      width: float = 1, 
                      height: float = 1, 
                      depth: float = 1,
                      material_type: str = "basic",
                      color: str = "#ffffff"):
    """
    Create a mesh configuration
    
    Args:
        geometry_type: Type of geometry ('box', 'sphere', 'plane')
        width: Width (for box/plane)
        height: Height (for box/plane) 
        depth: Depth (for box)
        material_type: Type of material ('basic', 'standard', 'phong')
        color: Hex color
    
    Returns:
        dict: Mesh configuration
    """
    valid_geometries = ["box", "sphere", "plane", "cylinder", "cone"]
    valid_materials = ["basic", "standard", "phong", "lambert"]
    
    if geometry_type not in valid_geometries:
        raise ValueError(f"Geometry type must be one of: {valid_geometries}")
    
    if material_type not in valid_materials:
        raise ValueError(f"Material type must be one of: {valid_materials}")
    
    return {
        "type": "mesh",
        "geometry": {
            "type": geometry_type,
            "width": width,
            "height": height,
            "depth": depth
        },
        "material": {
            "type": material_type,
            "color": color
        }
    }

@anvil.server.callable
def create_light_config(light_type: str = "directional",
                       color: str = "#ffffff",
                       intensity: float = 1.0,
                       position: Tuple[float, float, float] = (0, 10, 0)):
    """
    Create a light configuration
    
    Args:
        light_type: Type of light ('directional', 'point', 'spot', 'ambient')
        color: Light color
        intensity: Light intensity
        position: Light position (x, y, z)
    
    Returns:
        dict: Light configuration
    """
    valid_lights = ["directional", "point", "spot", "ambient"]
    if light_type not in valid_lights:
        raise ValueError(f"Light type must be one of: {valid_lights}")
    
    return {
        "type": "light",
        "light_type": light_type,
        "color": color,
        "intensity": intensity,
        "position": {
            "x": position[0],
            "y": position[1], 
            "z": position[2]
        }
    }

@anvil.server.callable
def get_scene_presets():
    """Get predefined 3D scene configurations - easily modifiable by AI"""
    return {
        "basic_scene": {
            "scene": {"background": "#87CEEB", "fog_enabled": True},
            "camera": {"camera_type": "perspective", "fov": 75},
            "lights": [
                {"light_type": "ambient", "color": "#404040", "intensity": 0.4},
                {"light_type": "directional", "color": "#ffffff", "intensity": 1.0, "position": (1, 1, 1)}
            ]
        },
        "product_showcase": {
            "scene": {"background": "#f0f0f0", "fog_enabled": False},
            "camera": {"camera_type": "perspective", "fov": 50},
            "lights": [
                {"light_type": "ambient", "color": "#404040", "intensity": 0.3},
                {"light_type": "directional", "color": "#ffffff", "intensity": 0.8, "position": (2, 2, 2)},
                {"light_type": "point", "color": "#ffffff", "intensity": 0.5, "position": (-2, 2, -2)}
            ]
        },
        "game_scene": {
            "scene": {"background": "#000000", "fog_enabled": True},
            "camera": {"camera_type": "perspective", "fov": 60},
            "lights": [
                {"light_type": "ambient", "color": "#202020", "intensity": 0.2},
                {"light_type": "directional", "color": "#ffffff", "intensity": 0.8, "position": (0, 1, 0)}
            ]
        }
    }
