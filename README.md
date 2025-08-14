# Timeline Visualization Component

A React-based timeline component that visualizes project items in a compact, space-efficient layout with interactive features.

## Setup project

1. **Navigate to the project directory**

   ```bash
   cd timeline
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm start
   ```

4. **View the timeline**
   - The application will automatically open in your default browser
   - If not, navigate to the URL shown in the terminal (typically `http://localhost:1234`)

## Features Implemented

### Core Requirements

- ** Compact Lane Layout**: Uses the provided `assignLanes.js` algorithm to efficiently pack timeline items
- ** Space-Efficient Design**: Items that don't overlap temporally share lanes
- ** YYYY-MM-DD Date Format**: Properly handles date strings without time zones
- **Clean, Maintainable Code**: Well-structured React components with clear separation of concerns

### Enhanced Features

- ** Zoom Functionality**: Zoom in/out using buttons
- ** Drag & Drop**: Click and drag items horizontally to change their start/end dates
- ** Inline Editing**: Double-click any item to edit its name with keyboard shortcuts
- ** Visual Timeline Markers**: Month markers for easy date reference
- ** Color-Coded Lanes**: Different gradient colors for visual distinction
- ** Responsive Design**: Works on desktop and mobile devices

## User Interactions

- **Zoom**: Use Ctrl+scroll wheel or zoom buttons to change timeline scale
- **Drag Items**: Click and drag any timeline item to reschedule its dates
- **Edit Names**: Double-click any item to edit its name inline
- **Keyboard Shortcuts**:
  - Enter: Save edit
  - Escape: Cancel edit
- **Visual Feedback**: Hover effects and animations provide immediate feedback

## What I Like About This Implementation

1. **Faithful to Requirements**: Implements all core specifications using the provided `assignLanes.js`
2. **Space Efficiency**: Smart lane assignment minimizes vertical space while maintaining readability
3. **Interactive Experience**: The combination of zoom, drag-and-drop, and editing creates an engaging UX
4. **Visual Polish**: Month markers, gradient colors, and animations make the timeline attractive
5. **Performance**: Efficient React state management and smooth animations
6. **Accessibility**: Good contrast, tooltips, keyboard support, and focus states

## What I Would Change If Doing It Again

1. **Enhanced Drag Feedback**: Add ghost images and better visual indicators during drag operations
2. **Resizable Items**: Allow dragging item edges to change duration, not just start dates
3. **Virtualization**: For very large datasets, implement virtual scrolling for better performance
4. **Undo/Redo**: Add action history for timeline modifications
5. **Conflict Resolution**: Implement logic to handle overlapping items more intelligently
6. **Real-time Collaboration**: Add multi-user editing capabilities
7. **Advanced Filtering**: Allow filtering items by date ranges or properties

## Design Decisions

### Timeline Layout

- **Inspiration**: Studied Gantt charts (Asana, Monday.com) and GitHub's contribution timeline
- **Lane Algorithm**: Used the provided `assignLanes.js` exactly as specified for consistency
- **Visual Hierarchy**: Month markers provide temporal anchors while lane colors aid organization

### Interaction Design

- **Drag Behavior**: Horizontal-only dragging prevents accidental vertical movement
- **Edit Trigger**: Double-click is intuitive and doesn't conflict with drag operations
- **Zoom Implementation**: Ctrl+scroll follows common UI patterns (like Google Maps)

### Technical Choices

- **React Hooks**: Modern state management with useState and useRef
- **CSS Transforms**: Hardware-accelerated zoom using transform: scaleX()
- **Event Handling**: Custom mouse event handling for smooth drag operations
- **Responsive Design**: Flexbox layouts and media queries for mobile compatibility

### Visual Design

- **Color Palette**: Gradient backgrounds provide depth and visual interest
- **Typography**: System fonts for consistency across platforms
- **Spacing**: Generous padding and margins for clarity and usability
- **Animations**: Subtle transitions enhance the user experience without being distracting

## How I Would Test This Implementation

### Unit Tests

- **Lane Assignment Logic**: Test the `assignLanes.js` function with various data sets
- **Date Calculations**: Verify position calculations and date formatting
- **State Management**: Test item updates, editing, and zoom functionality
- **Edge Cases**: Empty datasets, single items, items with same dates

### Integration Tests

- **User Interactions**: Test drag-and-drop, editing, and zoom workflows
- **Responsive Behavior**: Test on different screen sizes and devices
- **Performance**: Test with large datasets (100+ items)
- **Browser Compatibility**: Test across modern browsers

### E2E Tests

- **Complete User Flows**: Full workflow from viewing to editing to saving
- **Accessibility**: Screen reader compatibility and keyboard navigation
- **Error Handling**: Network failures, invalid data, edge cases

### Test Scenarios

- **Timeline with overlapping items**: Verify correct lane assignment
- **Very short/long duration items**: Test minimum width and text overflow
- **Extreme zoom levels**: Ensure usability at all zoom levels
- **Mobile interactions**: Touch-based dragging and editing
