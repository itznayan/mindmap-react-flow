# Quick Start Guide

## Installation & Running

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

3. **Open browser:**
   Navigate to `http://localhost:5173`

## Testing the Features

### 1. Basic Navigation
- Click on the central "Vitamins in Human Body" node to see it expand/collapse
- Click on any green node (first level) to expand its children
- Notice how nodes are color-coded by level

### 2. Hover Interactions
- Hover over any node to see it highlighted
- Check the sidebar - it shows information about the hovered node
- Notice the blue highlight border on hovered nodes

### 3. Node Selection
- Click on a node to select it
- Selected nodes show a yellow highlight
- The sidebar displays detailed information about the selected node
- Connected edges are highlighted when a node is selected

### 4. Edit Functionality
- Select any node
- Click the "Edit" button (pencil icon) in the sidebar
- Modify the label or summary
- Click "Save" - the changes appear immediately in the visualization

### 5. Control Actions
- **Expand All**: Expands every node in the hierarchy
- **Collapse All**: Collapses everything except the root
- **Fit View**: Resets the viewport to show all visible nodes
- **Add Node**: Adds a new node to the root (can be edited after)
- **Download**: Downloads the current mindmap data as JSON

### 6. Data-Driven Testing
- Open `data/data-format.json`
- Modify any node's label or summary
- Save the file
- The changes should appear in the UI (may need to refresh if hot reload doesn't catch it)
- Add a new child node to any existing node
- It will appear in the visualization when that parent is expanded

## Troubleshooting

### Port Already in Use
If port 5173 is busy, Vite will automatically use the next available port. Check the terminal output.

### Dependencies Issues
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Build Issues
```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

## Next Steps

1. Take screenshots of different states for submission
2. Record a demo video showing all features
3. Customize the data in `data-format.json` to test with your own content




