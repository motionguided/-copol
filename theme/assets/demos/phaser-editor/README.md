# Phaser Editor 2D Platformer Demo

This directory contains a complete Phaser Editor 2D platformer game demo with scene editor integration, demonstrating advanced game development capabilities.

## 📁 Files in this Directory

### 🎮 Game Files
- **test.html** - Main game HTML file (6.5KB)
- **volcano-game.js** - Complete Phaser game implementation (100KB)

### 🎨 Assets Directory
- **static/assets/** - Complete game asset collection including:
  - **animations.json** - Character animation definitions
  - **asset-pack.json** - Asset pack configuration
  - **atlas/** - Texture atlas files (player, ui, volcano)
  - **Background/** - Background images
  - **dino.png** - Character sprites
  - **FufuSuperDino.png** - Main character sprite
  - **guapen.png** - Additional character sprite
  - **preload-asset-pack.json** - Preload configuration

## 🎯 Demo Features

### 🎮 Game Mechanics
- ✅ **Platformer gameplay** with character movement
- ✅ **Volcano-themed level** with background layers
- ✅ **Character animations** with sprite sheets
- ✅ **UI elements** and HUD components
- ✅ **Scene management** and transitions

### 🛠️ Technical Features
- ✅ **Phaser Editor 2D integration** - Scene editor compatibility
- ✅ **Modular architecture** - Organized code structure
- ✅ **Asset management** - Efficient loading and organization
- ✅ **Animation system** - Character and object animations
- ✅ **Physics engine** - Collision detection and movement

### 🎨 Visual Assets
- ✅ **Texture atlases** - Optimized sprite rendering
- ✅ **Background layers** - Parallax scrolling effects
- ✅ **Character sprites** - Multiple character designs
- ✅ **UI elements** - Game interface components
- ✅ **Animation frames** - Smooth character movement

## 🚀 How to Use

### 1. Run the Demo
```bash
# Start a local server
python3 -m http.server 8080

# Open in browser
http://localhost:8080/test.html
```

### 2. Game Controls
- **Arrow Keys** - Move character left/right
- **Spacebar** - Jump
- **Mouse** - Interact with UI elements

### 3. Phaser Editor 2D Integration
This demo is designed to work with Phaser Editor 2D:
- **Scene files** can be edited in the visual editor
- **Asset management** follows Phaser Editor conventions
- **Code structure** supports editor-generated scenes

## 🔗 Integration with COPOL

### 🎯 Game Development Workflow
This demo demonstrates how Phaser games can be integrated into the COPOL platform:

1. **Visual Design** - Use Phaser Editor 2D for scene creation
2. **Code Generation** - Export scenes to JavaScript
3. **Asset Management** - Organize sprites and animations
4. **Anvil Integration** - Embed games in Anvil forms
5. **Python Backend** - Handle game data and scoring

### 🏗️ Architecture Benefits
- ✅ **Visual Scene Editing** - No-code game level design
- ✅ **Asset Optimization** - Efficient sprite and texture management
- ✅ **Modular Code** - Reusable game components
- ✅ **Cross-Platform** - Web-based game deployment
- ✅ **Anvil Integration** - Seamless web app integration

## 📋 Development Notes

### 🎮 Game Structure
```javascript
// Main game configuration
const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    scene: [GameScene],
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 300 },
            debug: false
        }
    }
};
```

### 🎨 Asset Loading
```javascript
// Asset pack loading
this.load.pack('preload', 'preload-asset-pack.json');
this.load.atlas('player', 'atlas/player.png', 'atlas/player.json');
this.load.image('background', 'Background/volcano-background.png');
```

### 🎯 Scene Management
```javascript
// Scene transitions and management
this.scene.start('GameScene');
this.scene.pause('MenuScene');
this.scene.resume('GameScene');
```

## 🚀 Next Steps

1. **Upload to Anvil Assets** for automatic version control
2. **Create Phaser Editor 2D integration** workflow
3. **Develop modular game components** for reuse
4. **Integrate with Python backend** for game data
5. **Create game templates** for rapid development

## 🎵 Educational Value

This demo serves as a comprehensive example of:
- **Modern game development** with Phaser 3
- **Visual scene editing** with Phaser Editor 2D
- **Asset management** and optimization
- **Code organization** and modularity
- **Web-based game deployment**

---
*Last Updated: September 12, 2025*
*Location: theme/assets/demos/phaser-editor/platformer-demo/*




