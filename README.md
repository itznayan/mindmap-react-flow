Video Link : https://drive.google.com/file/d/10_CYGbUnwtKu16twOVB1chpINoA1RGlZ/view?usp=sharing







# Interactive Mindmap UI - Frontend Development Assignment

An interactive, data-driven mindmap visualization tool built with React and React Flow. This application allows users to explore hierarchical data structures through an intuitive node-link diagram interface.

## 🚀 Features

### Core Functionality
- **Interactive Mindmap Visualization**: Display hierarchical data as an interactive graph with nodes and connections
- **Data-Driven Rendering**: Entire visualization is generated from a JSON data file - no hardcoded nodes
- **Expand/Collapse Nodes**: Click nodes to expand or collapse their children
- **Hover Interactions**: Hover over nodes to see quick information
- **Node Selection**: Click nodes to view detailed information in the sidebar
- **Edit Functionality**: Edit node labels and summaries directly in the UI
- **Control Actions**: 
  - Expand All / Collapse All
  - Fit View (reset viewport)
  - Add Node
  - Download data as JSON

### Visual Features
- **Color-Coded Hierarchy**: Different colors for different levels (Blue → Green → Orange → Purple)
- **Highlighting**: Selected and hovered nodes are highlighted with visual feedback
- **Smooth Animations**: Transitions and animations for better UX
- **Responsive Layout**: Adaptive positioning based on node hierarchy

## 📋 Technologies Used

### Core Framework
- **React 18.2.0**: Modern React with hooks for state management
- **Vite 5.0.8**: Fast build tool and development server

### Libraries
- **React Flow 11.10.1**: 
  - Purpose: Professional graph visualization library for React
  - Why: Provides robust node/edge rendering, layout algorithms, and interactive features out of the box
  - Features Used: Custom nodes, edges, controls, minimap, background grid

### Development Tools
- **@vitejs/plugin-react**: React plugin for Vite
- **TypeScript types**: Type definitions for better development experience

## 🏗️ Architecture

### Project Structure
```
UI_asgnmt/
├── data/
│   └── data-format.json      # Data source (single source of truth)
├── src/
│   ├── components/
│   │   ├── Mindmap.jsx        # Main graph visualization component
│   │   ├── CustomNode.jsx     # Custom node component for React Flow
│   │   ├── Sidebar.jsx        # Right panel for node details
│   │   ├── ControlBar.jsx     # Top control buttons
│   │   └── EditModal.jsx      # Modal for editing nodes
│   ├── utils/
│   │   └── dataProcessor.js   # Data transformation and processing logic
│   ├── App.jsx                # Main application component
│   ├── main.jsx               # Application entry point
│   ├── App.css                # Application styles
│   └── index.css              # Global styles
├── index.html                 # HTML template
├── package.json               # Dependencies and scripts
├── vite.config.js            # Vite configuration
└── README.md                  # This file
```

### Component Hierarchy
```
App
├── ControlBar (top navigation)
├── Main Container
│   ├── Mindmap (graph visualization)
│   │   └── CustomNode (individual nodes)
│   └── Sidebar (node details panel)
└── EditModal (conditional, for editing)
```

## 🔄 Data Flow

### 1. Data Source
The application reads from `data/data-format.json`, which contains a hierarchical structure:
```json
{
  "root": {
    "id": "root",
    "label": "Node Label",
    "summary": "Node description",
    "children": [...]
  }
}
```

### 2. Data Processing (`dataProcessor.js`)
- **`processMindmapData()`**: 
  - Takes raw JSON data and `expandedNodes` Set
  - Recursively processes nodes
  - Calculates positions using radial layout algorithm
  - Assigns colors based on hierarchy level
  - Returns React Flow-compatible nodes and edges arrays

### 3. State Management (`App.jsx`)
- **Data State**: Stores the entire mindmap data structure
- **Expanded Nodes**: Tracks which nodes are expanded (Set of node IDs)
- **Selected/Hovered Nodes**: Tracks user interactions
- **View State**: Manages viewport fit operations

### 4. Rendering Pipeline
1. Data changes → `useEffect` triggers
2. `processMindmapData()` transforms data → nodes/edges arrays
3. React Flow renders nodes and edges
4. User interactions update state → re-render cycle

### 5. User Interactions
- **Click Node**: Toggles expansion state → triggers data reprocessing → updates visualization
- **Hover Node**: Updates hover state → highlights node → shows info in sidebar
- **Edit Node**: Opens modal → updates data → triggers reprocessing
- **Add Node**: Modifies data structure → triggers reprocessing

## 🎨 Design Decisions

### Layout Algorithm
- **Radial Layout**: Nodes positioned in a radial pattern around their parent
- **Level-Based Spacing**: Different radius values for different hierarchy levels
- **Sibling Distribution**: Children distributed evenly around parent based on count

### Color Scheme
- **Level 0 (Root)**: Blue (#3b82f6) - Central, most important
- **Level 1**: Green (#10b981) - Primary branches
- **Level 2**: Orange (#f59e0b) - Secondary branches
- **Level 3+**: Purple/Red - Deeper levels

### UI/UX Choices
- **Dark Theme**: Matches reference design, reduces eye strain
- **Sidebar**: Always visible for context, shows selected or hovered node
- **Modal Editing**: Non-intrusive editing experience
- **Visual Feedback**: Hover effects, highlighting, animations

## 🚦 Getting Started

### Prerequisites
- Node.js 16+ and npm/yarn

### Installation
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The application will be available at `http://localhost:5173`

## 📝 Usage

### Viewing the Mindmap
1. The mindmap loads with the root node expanded
2. Click any node to expand/collapse its children
3. Hover over nodes to see quick information
4. Click a node to view detailed information in the sidebar

### Editing Nodes
1. Click the "Edit" button next to any node's summary in the sidebar
2. Modify the label and/or summary in the modal
3. Click "Save" to apply changes
4. The visualization updates automatically

### Control Actions
- **Expand All**: Expands all nodes in the hierarchy
- **Collapse All**: Collapses all nodes except root
- **Fit View**: Resets the viewport to show all visible nodes
- **Add Node**: Adds a new child node to the root (can be edited after)
- **Download**: Downloads the current mindmap data as JSON

## 🔧 Customization

### Adding New Nodes
Simply edit `data/data-format.json`:
```json
{
  "id": "new-node-id",
  "label": "New Node",
  "summary": "Node description",
  "children": []
}
```

### Modifying Colors
Edit the `getNodeColor()` function in `src/utils/dataProcessor.js`:
```javascript
const colors = [
  { background: '#YOUR_COLOR', border: '#DARKER_COLOR' },
  // ...
]
```

### Adjusting Layout
Modify the `calculateNodePosition()` function in `src/utils/dataProcessor.js` to change:
- Radius values (distance from parent)
- Angle calculations (positioning around parent)
- Spacing between levels

## 📸 Screenshots

Screenshots should be placed in a `screenshots/` directory:
- `full-mindmap.png` - Complete expanded view
- `hover-interaction.png` - Hover state
- `node-selection.png` - Selected node with sidebar
- `collapsed-state.png` - Collapsed view
- `edit-modal.png` - Edit functionality

## 🎥 Demo Video

A demo video should be created showing:
1. Initial load and basic navigation
2. Hover interactions
3. Click to expand/collapse
4. Node selection and sidebar
5. Edit functionality
6. Control actions (Expand All, Collapse All, Fit View)
7. Add Node feature
8. Download functionality

## ✅ Requirements Checklist

### Functional Requirements
- ✅ Mindmap visualization with nodes and connections
- ✅ Hierarchical relationships (parent → child)
- ✅ Clear, readable layout
- ✅ Hover interactions with contextual information
- ✅ Click interactions (expand/collapse)
- ✅ Node highlighting
- ✅ Fit to View functionality
- ✅ Edit nodes in UI
- ✅ Data display on hover
- ✅ Data display in side panel

### Technical Requirements
- ✅ Data-driven (JSON file)
- ✅ No hardcoded nodes
- ✅ Changing data file updates visualization
- ✅ Clean code structure
- ✅ Scalable architecture

### Submission Requirements
- ✅ Solution description (this README)
- ⏳ Screenshots (to be added)
- ⏳ Demo video (to be created)

## 🎯 Key Capabilities Demonstrated

1. **Data-Driven Design**: The entire visualization is generated from JSON - modify `data-format.json` and the UI updates automatically
2. **Separation of Concerns**: Data processing, UI rendering, and state management are cleanly separated
3. **Interactive UX**: Rich interactions with visual feedback
4. **Maintainable Code**: Well-structured components and utilities
5. **Extensibility**: Easy to add new features or modify behavior

## 🔮 Future Enhancements (Optional)

- Drag-and-drop node repositioning
- Search/filter functionality
- Export as image (PNG/SVG)
- Undo/redo functionality
- Keyboard shortcuts
- Node connection editing
- Multiple mindmap support
- Collaboration features

## 📄 License

This project is created as part of a frontend development internship assignment.

## 👤 Author

Created as a demonstration of frontend development capabilities including:
- Complex UI implementation
- Data-driven visualizations
- Interactive user experiences
- Clean code architecture

---

**Note**: This application is a frontend-only solution. No backend is required - all data is stored in the JSON file and managed in React state.




