import React, { useState, useRef } from 'react';
import { Move, Settings, X, Maximize2, Minimize2, RefreshCw } from 'lucide-react';

interface DashboardWidgetProps {
  id: string;
  title: string;
  type: 'chart' | 'metric' | 'table' | 'list';
  size: 'small' | 'medium' | 'large';
  position: { x: number; y: number };
  children: React.ReactNode;
  onMove?: (id: string, position: { x: number; y: number }) => void;
  onResize?: (id: string, size: 'small' | 'medium' | 'large') => void;
  onRemove?: (id: string) => void;
  onRefresh?: (id: string) => void;
  onSettings?: (id: string) => void;
  isDragging?: boolean;
  isResizing?: boolean;
}

const DashboardWidget: React.FC<DashboardWidgetProps> = ({
  id,
  title,
  type,
  size,
  position,
  children,
  onMove,
  onResize,
  onRemove,
  onRefresh,
  onSettings,
  isDragging = false,
  isResizing = false
}) => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [dragStart, setDragStart] = useState<{ x: number; y: number } | null>(null);
  const widgetRef = useRef<HTMLDivElement>(null);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget || (e.target as HTMLElement).closest('.widget-header')) {
      setDragStart({ x: e.clientX - position.x, y: e.clientY - position.y });
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (dragStart && onMove) {
      const newPosition = {
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y
      };
      onMove(id, newPosition);
    }
  };

  const handleMouseUp = () => {
    setDragStart(null);
  };

  const handleResize = (newSize: 'small' | 'medium' | 'large') => {
    if (onResize) {
      onResize(id, newSize);
    }
  };

  const handleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  const getSizeClasses = () => {
    switch (size) {
      case 'small':
        return 'widget-small';
      case 'medium':
        return 'widget-medium';
      case 'large':
        return 'widget-large';
      default:
        return 'widget-medium';
    }
  };

  const getTypeIcon = () => {
    switch (type) {
      case 'chart':
        return '📊';
      case 'metric':
        return '📈';
      case 'table':
        return '📋';
      case 'list':
        return '📝';
      default:
        return '📊';
    }
  };

  return (
    <div
      ref={widgetRef}
      className={`dashboard-widget ${getSizeClasses()} ${isDragging ? 'dragging' : ''} ${isResizing ? 'resizing' : ''} ${isFullscreen ? 'fullscreen' : ''}`}
      style={{
        position: 'absolute',
        left: position.x,
        top: position.y,
        zIndex: isDragging ? 1000 : 1
      }}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Widget Header */}
      <div className="widget-header">
        <div className="widget-title">
          <span className="widget-icon">{getTypeIcon()}</span>
          <h3 className="widget-title-text">{title}</h3>
        </div>
        
        <div className={`widget-actions ${isHovered ? 'visible' : ''}`}>
          <button
            onClick={() => onRefresh?.(id)}
            className="widget-action-btn"
            title="Refresh"
          >
            <RefreshCw className="action-icon" />
          </button>
          
          <button
            onClick={handleFullscreen}
            className="widget-action-btn"
            title="Toggle Fullscreen"
          >
            {isFullscreen ? <Minimize2 className="action-icon" /> : <Maximize2 className="action-icon" />}
          </button>
          
          <button
            onClick={() => onSettings?.(id)}
            className="widget-action-btn"
            title="Settings"
          >
            <Settings className="action-icon" />
          </button>
          
          <button
            onClick={() => onRemove?.(id)}
            className="widget-action-btn remove"
            title="Remove Widget"
          >
            <X className="action-icon" />
          </button>
        </div>
      </div>

      {/* Widget Content */}
      <div className="widget-content">
        {children}
      </div>

      {/* Resize Handles */}
      {!isFullscreen && (
        <>
          <div className="resize-handle resize-n" onMouseDown={() => {/* Handle resize */}} />
          <div className="resize-handle resize-s" onMouseDown={() => {/* Handle resize */}} />
          <div className="resize-handle resize-e" onMouseDown={() => {/* Handle resize */}} />
          <div className="resize-handle resize-w" onMouseDown={() => {/* Handle resize */}} />
          <div className="resize-handle resize-ne" onMouseDown={() => {/* Handle resize */}} />
          <div className="resize-handle resize-nw" onMouseDown={() => {/* Handle resize */}} />
          <div className="resize-handle resize-se" onMouseDown={() => {/* Handle resize */}} />
          <div className="resize-handle resize-sw" onMouseDown={() => {/* Handle resize */}} />
        </>
      )}

      {/* Size Controls */}
      {!isFullscreen && (
        <div className="size-controls">
          <button
            onClick={() => handleResize('small')}
            className={`size-btn ${size === 'small' ? 'active' : ''}`}
          >
            S
          </button>
          <button
            onClick={() => handleResize('medium')}
            className={`size-btn ${size === 'medium' ? 'active' : ''}`}
          >
            M
          </button>
          <button
            onClick={() => handleResize('large')}
            className={`size-btn ${size === 'large' ? 'active' : ''}`}
          >
            L
          </button>
        </div>
      )}
    </div>
  );
};

export default DashboardWidget;
