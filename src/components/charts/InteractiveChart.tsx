import React, { useState, useCallback } from 'react';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Brush } from 'recharts';
import { ZoomIn, ZoomOut, RotateCcw, Download, Maximize2, Minimize2 } from 'lucide-react';

interface InteractiveChartProps {
  data: any[];
  type: 'line' | 'area' | 'bar' | 'pie';
  title: string;
  height?: number;
  showBrush?: boolean;
  showZoom?: boolean;
  showFullscreen?: boolean;
  onDataPointClick?: (data: any) => void;
  onExport?: () => void;
}

const InteractiveChart: React.FC<InteractiveChartProps> = ({
  data,
  type,
  title,
  height = 400,
  showBrush = true,
  showZoom = true,
  showFullscreen = true,
  onDataPointClick,
  onExport
}) => {
  const [zoomLevel, setZoomLevel] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [selectedDataPoint, setSelectedDataPoint] = useState<any>(null);
  const [brushRange, setBrushRange] = useState<[number, number]>([0, 100]);

  const COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#ef4444'];

  const handleZoomIn = useCallback(() => {
    setZoomLevel(prev => Math.min(prev * 1.2, 3));
  }, []);

  const handleZoomOut = useCallback(() => {
    setZoomLevel(prev => Math.max(prev / 1.2, 0.5));
  }, []);

  const handleResetZoom = useCallback(() => {
    setZoomLevel(1);
    setBrushRange([0, 100]);
  }, []);

  const handleFullscreen = useCallback(() => {
    setIsFullscreen(!isFullscreen);
  }, [isFullscreen]);

  const handleDataPointClick = useCallback((data: any) => {
    setSelectedDataPoint(data);
    onDataPointClick?.(data);
  }, [onDataPointClick]);

  const handleBrushChange = useCallback((range: [number, number]) => {
    setBrushRange(range);
  }, []);

  const renderChart = () => {
    const commonProps = {
      data: data,
      height: isFullscreen ? window.innerHeight - 200 : height,
      onClick: handleDataPointClick,
      style: { transform: `scale(${zoomLevel})`, transformOrigin: 'center' }
    };

    switch (type) {
      case 'line':
        return (
          <LineChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
            <XAxis dataKey="name" stroke="rgba(255, 255, 255, 0.6)" />
            <YAxis stroke="rgba(255, 255, 255, 0.6)" />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'rgba(15, 15, 35, 0.95)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '12px',
                color: '#ffffff'
              }}
            />
            <Legend />
            <Line 
              type="monotone" 
              dataKey="value" 
              stroke="#6366f1" 
              strokeWidth={3}
              dot={{ fill: '#6366f1', strokeWidth: 2, r: 6 }}
              activeDot={{ r: 8, stroke: '#6366f1', strokeWidth: 2 }}
            />
            {showBrush && (
              <Brush 
                dataKey="name" 
                height={30} 
                stroke="#6366f1"
                fill="rgba(99, 102, 241, 0.1)"
                onChange={handleBrushChange}
              />
            )}
          </LineChart>
        );

      case 'area':
        return (
          <AreaChart {...commonProps}>
            <defs>
              <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#6366f1" stopOpacity={0.1}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
            <XAxis dataKey="name" stroke="rgba(255, 255, 255, 0.6)" />
            <YAxis stroke="rgba(255, 255, 255, 0.6)" />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'rgba(15, 15, 35, 0.95)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '12px',
                color: '#ffffff'
              }}
            />
            <Legend />
            <Area
              type="monotone"
              dataKey="value"
              stroke="#6366f1"
              fill="url(#colorGradient)"
              strokeWidth={3}
            />
            {showBrush && (
              <Brush 
                dataKey="name" 
                height={30} 
                stroke="#6366f1"
                fill="rgba(99, 102, 241, 0.1)"
                onChange={handleBrushChange}
              />
            )}
          </AreaChart>
        );

      case 'bar':
        return (
          <BarChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
            <XAxis dataKey="name" stroke="rgba(255, 255, 255, 0.6)" />
            <YAxis stroke="rgba(255, 255, 255, 0.6)" />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'rgba(15, 15, 35, 0.95)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '12px',
                color: '#ffffff'
              }}
            />
            <Legend />
            <Bar 
              dataKey="value" 
              fill="url(#colorGradient)"
              radius={[4, 4, 0, 0]}
            />
            <defs>
              <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#6366f1" stopOpacity={0.4}/>
              </linearGradient>
            </defs>
          </BarChart>
        );

      case 'pie':
        return (
          <PieChart {...commonProps}>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{
                backgroundColor: 'rgba(15, 15, 35, 0.95)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '12px',
                color: '#ffffff'
              }}
            />
            <Legend />
          </PieChart>
        );

      default:
        return null;
    }
  };

  return (
    <div className={`interactive-chart ${isFullscreen ? 'fullscreen' : ''}`}>
      {/* Chart Controls */}
      <div className="chart-controls">
        <div className="chart-title">
          <h3>{title}</h3>
          {selectedDataPoint && (
            <div className="selected-data">
              <span className="data-label">Selected:</span>
              <span className="data-value">{selectedDataPoint.name}: {selectedDataPoint.value}</span>
            </div>
          )}
        </div>
        
        <div className="chart-actions">
          {showZoom && (
            <>
              <button onClick={handleZoomIn} className="control-btn" title="Zoom In">
                <ZoomIn className="control-icon" />
              </button>
              <button onClick={handleZoomOut} className="control-btn" title="Zoom Out">
                <ZoomOut className="control-icon" />
              </button>
              <button onClick={handleResetZoom} className="control-btn" title="Reset Zoom">
                <RotateCcw className="control-icon" />
              </button>
            </>
          )}
          
          {showFullscreen && (
            <button onClick={handleFullscreen} className="control-btn" title="Toggle Fullscreen">
              {isFullscreen ? <Minimize2 className="control-icon" /> : <Maximize2 className="control-icon" />}
            </button>
          )}
          
          {onExport && (
            <button onClick={onExport} className="control-btn" title="Export Chart">
              <Download className="control-icon" />
            </button>
          )}
        </div>
      </div>

      {/* Chart Container */}
      <div className="chart-container">
        <ResponsiveContainer width="100%" height={isFullscreen ? window.innerHeight - 200 : height}>
          {renderChart()}
        </ResponsiveContainer>
      </div>

      {/* Zoom Level Indicator */}
      {showZoom && (
        <div className="zoom-indicator">
          <span>Zoom: {Math.round(zoomLevel * 100)}%</span>
        </div>
      )}
    </div>
  );
};

export default InteractiveChart;
