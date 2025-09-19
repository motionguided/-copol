# Xonomy XML Editor Demos

This directory contains working Xonomy XML editor demos and core files, ready for integration with Anvil.works applications.

## 📁 Files in this Directory

### 🎯 Working Demos
- **xonomy-minimal-demo.html** - Complete working demo with 3 examples (Simple XML, COBOL, MusicXML)
- **xonomy-working-demo.html** - Advanced features demo

### 🔧 Core Library Files
- **xonomy.js** - Main Xonomy library (85KB)
- **xonomy.css** - Styling for XML editor (40KB)

### 🎨 UI Assets
- **minus.gif** - Collapse/expand icons
- **plus.gif** - Collapse/expand icons  
- **bullet_arrow_down.png** - UI elements
- **draghandle.gif** - Drag and drop handle

## 🎯 Demo Features

### xonomy-minimal-demo.html
- ✅ **Working Xonomy integration** with left-click bubble menus
- ✅ **Nerd/Laic view mode toggle** (technical vs user-friendly)
- ✅ **Multiple XML examples**:
  - Simple XML (person/name structure)
  - COBOL XML (program structure)
  - MusicXML (musical notation)
- ✅ **Interactive editing** with context menus
- ✅ **Real-time validation** and error handling

### xonomy-working-demo.html
- ✅ **Advanced features** demonstration
- ✅ **Complex XML structures**
- ✅ **Extended functionality**

## 🚀 How to Use

### 1. Basic Setup
```html
<!DOCTYPE html>
<html>
<head>
    <script src="xonomy.js"></script>
    <link rel="stylesheet" href="xonomy.css">
</head>
<body>
    <div id="editor"></div>
    <script>
        Xonomy.render(xmlString, document.getElementById("editor"), docSpec);
    </script>
</body>
</html>
```

### 2. View Mode Toggle
```javascript
// Switch to Nerd Mode (technical view)
function switchToNerdMode() {
    Xonomy.mode = "nerd";
    $(".xonomy").removeClass("laic").addClass("nerd");
}

// Switch to Laic Mode (user-friendly view)
function switchToLaicMode() {
    Xonomy.mode = "laic";
    $(".xonomy").removeClass("nerd").addClass("laic");
}
```

### 3. Document Specifications
```javascript
var docSpec = {
    elements: {
        "person": {
            menu: [
                {action: "add", caption: "Add Person"},
                {action: "delete", caption: "Delete Person"}
            ]
        },
        "name": {
            menu: [
                {action: "add", caption: "Add Name"},
                {action: "delete", caption: "Delete Name"}
            ]
        }
    }
};
```

## 🔗 Integration with SaxonJS

These Xonomy demos are designed to work with our SaxonJS collection for a hybrid approach:

- **Xonomy** - Handles 80% of the work (user interface, visual editing, menus)
- **SaxonJS** - Handles 20% of the work (validation, XSD processing, complex transformations)

### Benefits
- ✅ **User-friendly interface** with Xonomy's visual editing
- ✅ **Professional-grade validation** with SaxonJS
- ✅ **Real-time feedback** and error handling
- ✅ **Schema-driven editing** based on XSD specifications

## 📋 Next Steps

1. **Upload to Anvil Assets** for automatic version control
2. **Integrate with SaxonJS** for validation
3. **Create MusicXML editor** using hybrid approach
4. **Add more XML examples** (DITA, DocBook, etc.)

## 🎵 MusicXML Integration

The demos include MusicXML examples that can be extended to create a full music notation editor:

- **Note elements** - pitch, duration, voice
- **Measure structure** - beats, time signatures
- **Staff organization** - parts, instruments
- **Validation** - against MusicXML XSD schema

---
*Last Updated: September 12, 2025*
*Location: theme/assets/demos/xonomy/*




