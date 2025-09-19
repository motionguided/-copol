"""
Three.js Editor Integration for Anvil
Provides Python wrapper functions to control the Three.js editor from Anvil
"""

import anvil.server
import json
from datetime import datetime

# Initialize the Three.js Editor integration
class ThreeJSEditorManager:
    def __init__(self):
        self.scenes = {}  # Store scenes in memory
        self.current_scene_id = None
    
    @anvil.server.callable
    def get_editor_url(self) -> str:
        """Get the URL for the Three.js editor"""
        return anvil.media.from_file("threejs-editor-anvil/index.html")
    
    @anvil.server.callable
    def save_scene(self, scene_data: dict, scene_name: str = None) -> str:
        """Save a Three.js scene to Anvil Data Files"""
        if scene_name is None:
            scene_name = f"scene_{datetime.now().strftime('%Y%m%d_%H%M%S')}"
        
        # Store scene data
        self.scenes[scene_name] = {
            'data': scene_data,
            'created': datetime.now().isoformat(),
            'name': scene_name
        }
        
        # Save to Data Files
        scene_json = json.dumps(scene_data, indent=2)
        anvil.media.from_file(f"threejs-scenes/{scene_name}.json", scene_json)
        
        return scene_name
    
    @anvil.server.callable
    def load_scene(self, scene_name: str) -> dict:
        """Load a Three.js scene from Anvil Data Files"""
        if scene_name in self.scenes:
            return self.scenes[scene_name]['data']
        
        # Try to load from Data Files
        try:
            scene_file = anvil.media.from_file(f"threejs-scenes/{scene_name}.json")
            scene_data = json.loads(scene_file)
            return scene_data
        except:
            return None
    
    @anvil.server.callable
    def list_scenes(self) -> list:
        """List all saved Three.js scenes"""
        return list(self.scenes.keys())
    
    @anvil.server.callable
    def delete_scene(self, scene_name: str) -> bool:
        """Delete a Three.js scene"""
        if scene_name in self.scenes:
            del self.scenes[scene_name]
            return True
        return False
    
    @anvil.server.callable
    def get_scene_info(self, scene_name: str) -> dict:
        """Get information about a saved scene"""
        if scene_name in self.scenes:
            scene_info = self.scenes[scene_name].copy()
            del scene_info['data']  # Don't return the actual scene data
            return scene_info
        return None
    
    @anvil.server.callable
    def export_scene_to_gltf(self, scene_name: str) -> str:
        """Export a scene to GLTF format (placeholder)"""
        # This would require additional Three.js GLTF exporter
        # For now, return the JSON data
        scene_data = self.load_scene(scene_name)
        if scene_data:
            return json.dumps(scene_data, indent=2)
        return None
    
    @anvil.server.callable
    def create_default_scene(self) -> dict:
        """Create a default Three.js scene"""
        default_scene = {
            "metadata": {
                "version": 4.5,
                "type": "Object",
                "generator": "COPOL Three.js Editor"
            },
            "object": {
                "uuid": "default-scene-uuid",
                "type": "Scene",
                "name": "Default Scene",
                "children": [
                    {
                        "uuid": "default-camera-uuid",
                        "type": "PerspectiveCamera",
                        "name": "Camera",
                        "position": [0, 5, 10],
                        "rotation": [0, 0, 0],
                        "fov": 50,
                        "aspect": 1,
                        "near": 0.01,
                        "far": 1000
                    },
                    {
                        "uuid": "default-light-uuid",
                        "type": "DirectionalLight",
                        "name": "Directional Light",
                        "position": [5, 5, 5],
                        "color": 16777215,
                        "intensity": 1
                    },
                    {
                        "uuid": "default-cube-uuid",
                        "type": "Mesh",
                        "name": "Default Cube",
                        "position": [0, 0, 0],
                        "rotation": [0, 0, 0],
                        "scale": [1, 1, 1],
                        "geometry": {
                            "uuid": "default-cube-geometry-uuid",
                            "type": "BoxGeometry",
                            "width": 1,
                            "height": 1,
                            "depth": 1
                        },
                        "material": {
                            "uuid": "default-cube-material-uuid",
                            "type": "MeshLambertMaterial",
                            "color": 65280
                        }
                    }
                ]
            }
        }
        return default_scene
    
    @anvil.server.callable
    def add_object_to_scene(self, scene_name: str, object_type: str, object_data: dict) -> bool:
        """Add an object to an existing scene"""
        scene_data = self.load_scene(scene_name)
        if not scene_data:
            return False
        
        # Add object to scene
        if 'object' in scene_data and 'children' in scene_data['object']:
            scene_data['object']['children'].append(object_data)
            self.save_scene(scene_data, scene_name)
            return True
        
        return False
    
    @anvil.server.callable
    def remove_object_from_scene(self, scene_name: str, object_uuid: str) -> bool:
        """Remove an object from a scene by UUID"""
        scene_data = self.load_scene(scene_name)
        if not scene_data:
            return False
        
        # Remove object from scene
        if 'object' in scene_data and 'children' in scene_data['object']:
            children = scene_data['object']['children']
            scene_data['object']['children'] = [
                child for child in children if child.get('uuid') != object_uuid
            ]
            self.save_scene(scene_data, scene_name)
            return True
        
        return False
    
    @anvil.server.callable
    def get_scene_statistics(self, scene_name: str) -> dict:
        """Get statistics about a scene"""
        scene_data = self.load_scene(scene_name)
        if not scene_data:
            return None
        
        stats = {
            'total_objects': 0,
            'meshes': 0,
            'lights': 0,
            'cameras': 0,
            'materials': 0,
            'geometries': 0
        }
        
        def count_objects(obj):
            if isinstance(obj, dict):
                if 'type' in obj:
                    stats['total_objects'] += 1
                    if obj['type'] == 'Mesh':
                        stats['meshes'] += 1
                    elif obj['type'] in ['DirectionalLight', 'PointLight', 'SpotLight', 'AmbientLight']:
                        stats['lights'] += 1
                    elif obj['type'] in ['PerspectiveCamera', 'OrthographicCamera']:
                        stats['cameras'] += 1
                    elif obj['type'].endswith('Material'):
                        stats['materials'] += 1
                    elif obj['type'].endswith('Geometry'):
                        stats['geometries'] += 1
                
                for key, value in obj.items():
                    if isinstance(value, (dict, list)):
                        count_objects(value)
            elif isinstance(obj, list):
                for item in obj:
                    count_objects(item)
        
        count_objects(scene_data)
        return stats

# Initialize the manager
threejs_manager = ThreeJSEditorManager()

# Expose functions to Anvil
@anvil.server.callable
def get_threejs_editor_url() -> str:
    """Get the URL for the Three.js editor"""
    return threejs_manager.get_editor_url()

@anvil.server.callable
def save_threejs_scene(scene_data: dict, scene_name: str = None) -> str:
    """Save a Three.js scene"""
    return threejs_manager.save_scene(scene_data, scene_name)

@anvil.server.callable
def load_threejs_scene(scene_name: str) -> dict:
    """Load a Three.js scene"""
    return threejs_manager.load_scene(scene_name)

@anvil.server.callable
def list_threejs_scenes() -> list:
    """List all saved Three.js scenes"""
    return threejs_manager.list_scenes()

@anvil.server.callable
def delete_threejs_scene(scene_name: str) -> bool:
    """Delete a Three.js scene"""
    return threejs_manager.delete_scene(scene_name)

@anvil.server.callable
def get_threejs_scene_info(scene_name: str) -> dict:
    """Get information about a saved scene"""
    return threejs_manager.get_scene_info(scene_name)

@anvil.server.callable
def create_default_threejs_scene() -> dict:
    """Create a default Three.js scene"""
    return threejs_manager.create_default_scene()

@anvil.server.callable
def add_object_to_threejs_scene(scene_name: str, object_type: str, object_data: dict) -> bool:
    """Add an object to an existing scene"""
    return threejs_manager.add_object_to_scene(scene_name, object_type, object_data)

@anvil.server.callable
def remove_object_from_threejs_scene(scene_name: str, object_uuid: str) -> bool:
    """Remove an object from a scene by UUID"""
    return threejs_manager.remove_object_from_scene(scene_name, object_uuid)

@anvil.server.callable
def get_threejs_scene_statistics(scene_name: str) -> dict:
    """Get statistics about a scene"""
    return threejs_manager.get_scene_statistics(scene_name)

# Additional utility functions
@anvil.server.callable
def get_threejs_editor_assets() -> list:
    """Get list of all Three.js editor assets"""
    return [
        "threejs-editor-anvil/index.html",
        "threejs-editor-anvil/css/main.css",
        "threejs-editor-anvil/js/Editor.js",
        "threejs-editor-anvil/js/Viewport.js",
        "threejs-editor-anvil/js/Toolbar.js",
        "threejs-editor-anvil/js/Sidebar.js",
        "threejs-editor-anvil/js/Menubar.js",
        "threejs-editor-anvil/build/three.module.js",
        "threejs-editor-anvil/examples/jsm/controls/TransformControls.js"
    ]

@anvil.server.callable
def validate_threejs_scene(scene_data: dict) -> dict:
    """Validate a Three.js scene data structure"""
    validation_result = {
        'valid': True,
        'errors': [],
        'warnings': []
    }
    
    try:
        # Check required fields
        if 'metadata' not in scene_data:
            validation_result['errors'].append('Missing metadata field')
            validation_result['valid'] = False
        
        if 'object' not in scene_data:
            validation_result['errors'].append('Missing object field')
            validation_result['valid'] = False
        
        # Check metadata
        if 'metadata' in scene_data:
            metadata = scene_data['metadata']
            if 'version' not in metadata:
                validation_result['warnings'].append('Missing version in metadata')
            
            if 'type' not in metadata:
                validation_result['warnings'].append('Missing type in metadata')
        
        # Check object structure
        if 'object' in scene_data:
            obj = scene_data['object']
            if 'uuid' not in obj:
                validation_result['warnings'].append('Missing UUID in root object')
            
            if 'type' not in obj:
                validation_result['errors'].append('Missing type in root object')
                validation_result['valid'] = False
        
    except Exception as e:
        validation_result['valid'] = False
        validation_result['errors'].append(f'Validation error: {str(e)}')
    
    return validation_result


