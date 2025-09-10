# server_code/library_manager.py
"""
Central Library Manager - Acts as a package manager for Data Files
Coordinates multiple JavaScript libraries with AI-friendly Python wrappers
"""

import anvil.media
import anvil.server
from typing import Dict, List, Optional

class LibraryManager:
    """Manages multiple JavaScript libraries stored in Data Files"""
    
    def __init__(self):
        self.libraries = {
            'gsap': {
                'version': '3.13.0',
                'file': 'gsap.min.js',
                'dependencies': [],
                'wrapper_module': 'gsap_wrappers'
            },
            'phaser': {
                'version': '3.70.0', 
                'file': 'phaser.min.js',
                'dependencies': [],
                'wrapper_module': 'phaser_wrappers'
            },
            'three': {
                'version': '0.158.0',
                'file': 'three.min.js', 
                'dependencies': [],
                'wrapper_module': 'threejs_wrappers'
            },
            'chartjs': {
                'version': '4.4.0',
                'file': 'chart.min.js',
                'dependencies': [],
                'wrapper_module': 'chartjs_wrappers'
            }
        }
    
    @anvil.server.callable
    def get_library_url(self, library_name: str) -> str:
        """Get Data Files URL for a specific library"""
        if library_name not in self.libraries:
            raise ValueError(f"Unknown library: {library_name}")
        
        lib_info = self.libraries[library_name]
        return anvil.media.from_file(lib_info['file'])
    
    @anvil.server.callable
    def get_library_info(self, library_name: str) -> Dict:
        """Get information about a library"""
        if library_name not in self.libraries:
            raise ValueError(f"Unknown library: {library_name}")
        
        return self.libraries[library_name]
    
    @anvil.server.callable
    def list_available_libraries(self) -> List[str]:
        """List all available libraries"""
        return list(self.libraries.keys())
    
    @anvil.server.callable
    def create_custom_bundle(self, library_names: List[str]) -> str:
        """
        Create a custom bundle of multiple libraries
        This would combine multiple JS files into one optimized bundle
        """
        # Validate all libraries exist
        for lib_name in library_names:
            if lib_name not in self.libraries:
                raise ValueError(f"Unknown library: {lib_name}")
        
        # In a real implementation, you'd combine the files
        # For now, return individual URLs
        bundle_info = {
            'libraries': library_names,
            'urls': [self.get_library_url(lib) for lib in library_names],
            'total_size': sum(len(lib) for lib in library_names)  # Placeholder
        }
        
        return bundle_info

# Global instance
library_manager = LibraryManager()

# Convenience functions for each library
@anvil.server.callable
def get_gsap_url():
    return library_manager.get_library_url('gsap')

@anvil.server.callable  
def get_phaser_url():
    return library_manager.get_library_url('phaser')

@anvil.server.callable
def get_threejs_url():
    return library_manager.get_library_url('three')

@anvil.server.callable
def get_chartjs_url():
    return library_manager.get_library_url('chartjs')
