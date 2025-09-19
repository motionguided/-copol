"""
Three.js Editor Anvil Form Template
This shows how to integrate the Three.js editor into an Anvil form
"""

# In your Anvil form's __init__ method:
def __init__(self, **properties):
    # Set Form properties and Data Bindings.
    self.init_components(**properties)
    
    # Initialize Three.js Editor
    self.init_threejs_editor()

def init_threejs_editor(self):
    """Initialize the Three.js editor in the form"""
    # Get the editor URL from the server
    editor_url = anvil.server.call('get_threejs_editor_url')
    
    # Set up the HTML content for the editor
    html_content = f'''
    <!DOCTYPE html>
    <html>
    <head>
        <title>Three.js Editor - COPOL</title>
        <style>
            body {{
                margin: 0;
                padding: 0;
                overflow: hidden;
                font-family: Arial, sans-serif;
            }}
            
            .editor-container {{
                width: 100vw;
                height: 100vh;
                position: relative;
            }}
            
            .anvil-controls {{
                position: fixed;
                top: 10px;
                right: 10px;
                z-index: 10000;
                background: rgba(0, 0, 0, 0.8);
                color: white;
                padding: 10px;
                border-radius: 5px;
                font-size: 12px;
            }}
            
            .anvil-controls button {{
                background: #007bff;
                color: white;
                border: none;
                padding: 5px 10px;
                margin: 2px;
                border-radius: 3px;
                cursor: pointer;
            }}
            
            .anvil-controls button:hover {{
                background: #0056b3;
            }}
        </style>
    </head>
    <body>
        <div class="anvil-controls">
            <div>COPOL Three.js Editor</div>
            <button onclick="saveScene()">Save Scene</button>
            <button onclick="loadScene()">Load Scene</button>
            <button onclick="createDefaultScene()">New Scene</button>
            <button onclick="exportScene()">Export</button>
        </div>
        
        <div class="editor-container">
            <iframe src="{editor_url}" width="100%" height="100%" frameborder="0"></iframe>
        </div>
        
        <script>
            // Anvil integration functions
            function saveScene() {{
                // Get scene data from the editor
                const iframe = document.querySelector('iframe');
                const editor = iframe.contentWindow.editor;
                
                if (editor) {{
                    const sceneData = editor.toJSON();
                    
                    // Send to Anvil server
                    fetch('/_/server/save_threejs_scene', {{
                        method: 'POST',
                        headers: {{
                            'Content-Type': 'application/json',
                        }},
                        body: JSON.stringify({{
                            'scene_data': sceneData,
                            'scene_name': 'my_scene_' + Date.now()
                        }})
                    }})
                    .then(response => response.json())
                    .then(data => {{
                        alert('Scene saved successfully!');
                    }})
                    .catch(error => {{
                        alert('Error saving scene: ' + error);
                    }});
                }}
            }}
            
            function loadScene() {{
                // Load scene from Anvil server
                fetch('/_/server/list_threejs_scenes')
                .then(response => response.json())
                .then(scenes => {{
                    if (scenes.length > 0) {{
                        const sceneName = scenes[0]; // Load first scene
                        
                        fetch('/_/server/load_threejs_scene', {{
                            method: 'POST',
                            headers: {{
                                'Content-Type': 'application/json',
                            }},
                            body: JSON.stringify({{'scene_name': sceneName}})
                        }})
                        .then(response => response.json())
                        .then(sceneData => {{
                            const iframe = document.querySelector('iframe');
                            const editor = iframe.contentWindow.editor;
                            
                            if (editor && sceneData) {{
                                editor.clear();
                                editor.fromJSON(sceneData);
                                alert('Scene loaded successfully!');
                            }}
                        }})
                        .catch(error => {{
                            alert('Error loading scene: ' + error);
                        }});
                    }} else {{
                        alert('No scenes found to load');
                    }}
                }})
                .catch(error => {{
                    alert('Error listing scenes: ' + error);
                }});
            }}
            
            function createDefaultScene() {{
                // Create a default scene
                fetch('/_/server/create_default_threejs_scene')
                .then(response => response.json())
                .then(sceneData => {{
                    const iframe = document.querySelector('iframe');
                    const editor = iframe.contentWindow.editor;
                    
                    if (editor) {{
                        editor.clear();
                        editor.fromJSON(sceneData);
                        alert('Default scene created!');
                    }}
                }})
                .catch(error => {{
                    alert('Error creating default scene: ' + error);
                }});
            }}
            
            function exportScene() {{
                // Export current scene
                const iframe = document.querySelector('iframe');
                const editor = iframe.contentWindow.editor;
                
                if (editor) {{
                    const sceneData = editor.toJSON();
                    const dataStr = JSON.stringify(sceneData, null, 2);
                    const dataBlob = new Blob([dataStr], {{type: 'application/json'}});
                    const url = URL.createObjectURL(dataBlob);
                    
                    const link = document.createElement('a');
                    link.href = url;
                    link.download = 'threejs-scene.json';
                    link.click();
                    
                    URL.revokeObjectURL(url);
                }}
            }}
        </script>
    </body>
    </html>
    '''
    
    # Set the HTML content to your HTML component
    # Assuming you have an HTML component called 'html_1'
    self.html_1.content = html_content

# Additional form methods for Three.js integration
def save_scene_button_click(self, **event_args):
    """Handle save scene button click"""
    try:
        # Get current scene data
        scene_data = anvil.server.call('get_threejs_scene_statistics', 'current_scene')
        
        if scene_data:
            # Save the scene
            scene_name = anvil.server.call('save_threejs_scene', scene_data, 'my_scene')
            self.status_label.text = f"Scene saved as: {scene_name}"
        else:
            self.status_label.text = "No scene data to save"
            
    except Exception as e:
        self.status_label.text = f"Error saving scene: {str(e)}"

def load_scene_button_click(self, **event_args):
    """Handle load scene button click"""
    try:
        # List available scenes
        scenes = anvil.server.call('list_threejs_scenes')
        
        if scenes:
            # Load the first scene
            scene_data = anvil.server.call('load_threejs_scene', scenes[0])
            if scene_data:
                self.status_label.text = f"Scene loaded: {scenes[0]}"
            else:
                self.status_label.text = "Failed to load scene data"
        else:
            self.status_label.text = "No scenes available to load"
            
    except Exception as e:
        self.status_label.text = f"Error loading scene: {str(e)}"

def create_default_scene_button_click(self, **event_args):
    """Handle create default scene button click"""
    try:
        # Create a default scene
        default_scene = anvil.server.call('create_default_threejs_scene')
        
        if default_scene:
            # Save the default scene
            scene_name = anvil.server.call('save_threejs_scene', default_scene, 'default_scene')
            self.status_label.text = f"Default scene created: {scene_name}"
        else:
            self.status_label.text = "Failed to create default scene"
            
    except Exception as e:
        self.status_label.text = f"Error creating default scene: {str(e)}"

def get_scene_list_button_click(self, **event_args):
    """Handle get scene list button click"""
    try:
        # Get list of scenes
        scenes = anvil.server.call('list_threejs_scenes')
        
        if scenes:
            scene_list = "\\n".join(scenes)
            self.status_label.text = f"Available scenes:\\n{scene_list}"
        else:
            self.status_label.text = "No scenes found"
            
    except Exception as e:
        self.status_label.text = f"Error getting scene list: {str(e)}"

# Form properties and components
# You'll need to add these components to your Anvil form:
# - html_1: HTML component for the Three.js editor
# - save_scene_button: Button to save scenes
# - load_scene_button: Button to load scenes  
# - create_default_scene_button: Button to create default scenes
# - get_scene_list_button: Button to list scenes
# - status_label: Label to show status messages


