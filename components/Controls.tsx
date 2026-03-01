import React, { useState } from 'react';
import { RotateCcw, SlidersHorizontal, Sparkles } from 'lucide-react';
import { WatermarkConfig, DEFAULT_CONFIG } from '../types';

interface ControlsProps {
  config: WatermarkConfig;
  onChange: (newConfig: WatermarkConfig) => void;
}

type TabType = 'basic' | 'advanced';

const Controls: React.FC<ControlsProps> = ({ 
    config, 
    onChange,
}) => {
  const [activeTab, setActiveTab] = useState<TabType>('basic');

  const handleChange = (key: keyof WatermarkConfig, value: any) => {
    onChange({ ...config, [key]: value });
  };

  // Helper to display Ratio as Integer Percentage for UI
  const toPercent = (val: number) => Math.round(val * 1000) / 10;

  // Calculate density percentage
  const densityValue = Math.round((1 - (config.gapXRatio / 0.5)) * 100);

  const handleDensityChange = (value: number) => {
      const newGap = 0.5 * (1 - (value / 100));
      onChange({
          ...config,
          gapXRatio: newGap,
          gapYRatio: newGap
      });
  };

  return (
    <div className="bg-white w-full h-full flex flex-col">
      
      {/* Tab Navigation */}
      <div className="flex border-b border-gray-100 shrink-0">
        <button 
            onClick={() => setActiveTab('basic')}
            className={`flex-1 py-3 text-sm font-medium flex items-center justify-center gap-2 transition-colors relative
                ${activeTab === 'basic' ? 'text-blue-600' : 'text-gray-500 hover:text-gray-700'}
            `}
        >
            <Sparkles className="w-4 h-4" /> 基础设置
            {activeTab === 'basic' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600" />}
        </button>
        <button 
            onClick={() => setActiveTab('advanced')}
            className={`flex-1 py-3 text-sm font-medium flex items-center justify-center gap-2 transition-colors relative
                ${activeTab === 'advanced' ? 'text-blue-600' : 'text-gray-500 hover:text-gray-700'}
            `}
        >
            <SlidersHorizontal className="w-4 h-4" /> 高级设置
            {activeTab === 'advanced' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600" />}
        </button>
      </div>

      {/* Scrollable Content Area - Compact Padding */}
      <div className="flex-1 overflow-y-auto p-4 pb-6">
        
        {/* === TAB: BASIC SETTINGS === */}
        {activeTab === 'basic' && (
            <div className="space-y-5 animate-fadeIn">
                
                {/* Row 1: Text Input + Color Picker - Compact */}
                <div className="flex gap-3 items-end">
                    <div className="flex-1">
                        <label className="block text-xs font-medium text-gray-500 mb-1.5 ml-1">水印文字</label>
                        <input
                            type="text"
                            value={config.text}
                            onChange={(e) => handleChange('text', e.target.value)}
                            className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-sm"
                            placeholder="请输入水印文字..."
                        />
                    </div>
                    <div>
                         <label className="block text-xs font-medium text-gray-500 mb-1.5 ml-1">颜色</label>
                         <div className="relative w-[44px] h-[44px] rounded-xl overflow-hidden shadow-sm border border-gray-200 shrink-0 bg-gray-50 hover:border-blue-400 transition-colors">
                            <div 
                                className="absolute inset-1 rounded-lg pointer-events-none border border-black/5"
                                style={{ backgroundColor: config.color }} 
                            />
                            <input
                                type="color"
                                value={config.color}
                                onChange={(e) => handleChange('color', e.target.value)}
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                            />
                        </div>
                    </div>
                </div>

                {/* Row 2: Font Size + Opacity (Grid Layout) - Compact Gap */}
                <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gray-50 p-3 rounded-xl border border-gray-100">
                        <div className="flex justify-between mb-2">
                            <label className="text-xs font-medium text-gray-500">字号</label>
                            <span className="text-xs text-gray-700 font-mono">{toPercent(config.fontSizeRatio)}%</span>
                        </div>
                        <input
                            type="range"
                            min="0.001"
                            max="0.2"
                            step="0.001"
                            value={config.fontSizeRatio}
                            onChange={(e) => handleChange('fontSizeRatio', parseFloat(e.target.value))}
                            className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600 block"
                        />
                    </div>

                    <div className="bg-gray-50 p-3 rounded-xl border border-gray-100">
                        <div className="flex justify-between mb-2">
                            <label className="text-xs font-medium text-gray-500">透明度</label>
                            <span className="text-xs text-gray-700 font-mono">{Math.round(config.opacity * 100)}%</span>
                        </div>
                        <input
                            type="range"
                            min="0"
                            max="1"
                            step="0.01"
                            value={config.opacity}
                            onChange={(e) => handleChange('opacity', parseFloat(e.target.value))}
                            className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600 block"
                        />
                    </div>
                </div>

                 <button
                    onClick={() => onChange(DEFAULT_CONFIG)}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium text-gray-500 bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors mt-2"
                >
                    <RotateCcw className="w-3.5 h-3.5" />
                    重置参数
                </button>
            </div>
        )}

        {/* === TAB: ADVANCED SETTINGS === */}
        {activeTab === 'advanced' && (
            <div className="space-y-5 animate-fadeIn">
                 {/* Mode Toggle */}
                 <div className="flex items-center justify-between bg-gray-50 px-3 py-2.5 rounded-xl border border-gray-100">
                    <span className="text-xs font-medium text-gray-600">全图平铺模式</span>
                    <button
                        onClick={() => handleChange('isRepeated', !config.isRepeated)}
                        className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                        config.isRepeated ? 'bg-blue-600' : 'bg-gray-300'
                        }`}
                    >
                        <span className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${
                        config.isRepeated ? 'translate-x-4' : 'translate-x-0.5'
                        }`} />
                    </button>
                </div>

                <div className="grid grid-cols-1 gap-5">
                    <div>
                        <div className="flex justify-between mb-2 px-1">
                            <label className="text-xs font-medium text-gray-500">旋转角度</label>
                            <span className="text-xs text-gray-700">{config.rotation}°</span>
                        </div>
                        <input
                            type="range"
                            min="-180"
                            max="180"
                            step="1"
                            value={config.rotation}
                            onChange={(e) => handleChange('rotation', parseInt(e.target.value))}
                            className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600 block"
                        />
                    </div>

                    {config.isRepeated && (
                         <div>
                            <div className="flex justify-between mb-2 px-1">
                                <label className="text-xs font-medium text-gray-500">水印密度</label>
                                <span className="text-xs text-gray-700">{densityValue}%</span>
                            </div>
                            <input
                                type="range"
                                min="0"
                                max="100"
                                step="1"
                                value={densityValue}
                                onChange={(e) => handleDensityChange(parseInt(e.target.value))}
                                className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600 block"
                            />
                             <div className="flex justify-between text-[10px] text-gray-400 px-1 mt-1">
                                <span>稀疏</span>
                                <span>密集</span>
                            </div>
                        </div>
                    )}

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <div className="flex justify-between mb-2 px-1">
                                <label className="text-xs font-medium text-gray-500">水平偏移</label>
                                <span className="text-xs text-gray-700">{toPercent(config.offsetXRatio)}%</span>
                            </div>
                            <input
                                type="range"
                                min="-0.5"
                                max="0.5"
                                step="0.005"
                                value={config.offsetXRatio}
                                onChange={(e) => handleChange('offsetXRatio', parseFloat(e.target.value))}
                                className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600 block"
                            />
                        </div>
                        <div>
                            <div className="flex justify-between mb-2 px-1">
                                <label className="text-xs font-medium text-gray-500">垂直偏移</label>
                                <span className="text-xs text-gray-700">{toPercent(config.offsetYRatio)}%</span>
                            </div>
                            <input
                                type="range"
                                min="-0.5"
                                max="0.5"
                                step="0.005"
                                value={config.offsetYRatio}
                                onChange={(e) => handleChange('offsetYRatio', parseFloat(e.target.value))}
                                className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600 block"
                            />
                        </div>
                    </div>
                </div>
            </div>
        )}

      </div>
    </div>
  );
};

export default Controls;