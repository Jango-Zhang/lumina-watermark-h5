import React, { useState, useEffect, useRef } from 'react';
import { Upload, Download, ImageIcon, ShieldCheck, Plus, X, AlertTriangle } from 'lucide-react';
import Controls from './components/Controls';
import WatermarkCanvas, { WatermarkCanvasHandle } from './components/WatermarkCanvas';
import { WatermarkConfig, DEFAULT_CONFIG, UploadedImage } from './types';

const App: React.FC = () => {
  const [images, setImages] = useState<UploadedImage[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  
  // State for delete confirmation
  const [imageToDelete, setImageToDelete] = useState<string | null>(null);

  // Global configuration state
  const [globalConfig, setGlobalConfig] = useState<WatermarkConfig>(DEFAULT_CONFIG);
  
  const canvasRef = useRef<WatermarkCanvasHandle>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const updateGlobalConfig = (newConfig: WatermarkConfig) => {
    setGlobalConfig(newConfig);
  };

  // Ensure selection validity
  useEffect(() => {
    if (images.length > 0 && !selectedId) {
        setSelectedId(images[0].id);
    } else if (images.length > 0 && selectedId && !images.find(i => i.id === selectedId)) {
        setSelectedId(images[0].id);
    }
  }, [images, selectedId]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      processFiles(Array.from(e.target.files));
    }
    e.target.value = '';
  };

  const processFiles = (files: File[]) => {
    files.forEach((file) => {
      if (!file.type.startsWith('image/')) return;

      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          const newImage: UploadedImage = {
              id: Math.random().toString(36).substr(2, 9),
              file,
              previewUrl: e.target?.result as string,
              width: img.width,
              height: img.height,
          };
          setImages(prev => [...prev, newImage]);
        };
        img.src = e.target?.result as string;
      };
      reader.readAsDataURL(file);
    });
  };

  // Initiate delete process
  const requestDelete = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setImageToDelete(id);
  };

  // Confirm delete action
  const confirmDelete = () => {
    if (imageToDelete) {
        setImages(prev => prev.filter(img => img.id !== imageToDelete));
        setImageToDelete(null);
    }
  };

  // Cancel delete action
  const cancelDelete = () => {
    setImageToDelete(null);
  };

  const downloadCurrent = () => {
    if (canvasRef.current) {
        canvasRef.current.download();
    }
  };

  const triggerUpload = () => {
      fileInputRef.current?.click();
  };

  const selectedImage = images.find(img => img.id === selectedId);

  return (
    <div className="h-screen flex flex-col bg-slate-50 text-slate-800 font-sans overflow-hidden">
      
      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept="image/*"
        className="hidden"
        onChange={handleFileSelect}
      />

      {/* Delete Confirmation Modal */}
      {imageToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-fadeIn">
            <div className="bg-white rounded-2xl p-6 w-full max-w-[320px] shadow-2xl transform transition-all scale-100 flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-red-100 text-red-500 rounded-full flex items-center justify-center mb-4">
                    <AlertTriangle className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">确认删除?</h3>
                <p className="text-sm text-gray-500 mb-6">您确定要移除这张图片吗？移除后将无法恢复，需要重新上传。</p>
                <div className="flex w-full gap-3">
                    <button 
                        onClick={cancelDelete}
                        className="flex-1 px-4 py-3 bg-gray-100 text-gray-700 font-medium rounded-xl hover:bg-gray-200 transition-colors"
                    >
                        取消
                    </button>
                    <button 
                        onClick={confirmDelete}
                        className="flex-1 px-4 py-3 bg-red-600 text-white font-medium rounded-xl hover:bg-red-700 transition-colors shadow-lg shadow-red-200"
                    >
                        确认删除
                    </button>
                </div>
            </div>
        </div>
      )}

      {/* Header - Minimalist */}
      <header className="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-4 shrink-0 z-20 shadow-sm">
         <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-sm shadow-sm">
                L
            </div>
            <h1 className="font-bold text-gray-800 text-lg">Lumina</h1>
         </div>
         
         {images.length > 0 && (
            <button
                onClick={downloadCurrent}
                className="flex items-center gap-1.5 bg-gray-900 hover:bg-black text-white px-3 py-1.5 rounded-full text-xs font-bold transition-all active:scale-95 shadow-md"
            >
                <Download className="w-3.5 h-3.5" />
                导出
            </button>
         )}
      </header>

      {/* Main Content Area */}
      {images.length === 0 ? (
        /* Empty State */
        <div className="flex-1 flex flex-col items-center justify-center p-6 animate-fadeIn">
            <div 
                onClick={triggerUpload}
                className="w-full max-w-sm aspect-[4/5] bg-white border-2 border-dashed border-gray-300 rounded-3xl flex flex-col items-center justify-center gap-6 shadow-sm hover:border-blue-400 transition-all cursor-pointer active:scale-95"
            >
                <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center">
                    <Upload className="w-10 h-10" />
                </div>
                <div className="text-center">
                    <h2 className="text-xl font-bold text-gray-800 mb-2">开始制作水印</h2>
                    <p className="text-gray-500 px-8">点击上传图片<br/>支持多图批量导入</p>
                </div>
                <div className="flex items-center gap-2 text-xs text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-full">
                    <ShieldCheck className="w-3 h-3" /> 纯本地处理，保护隐私
                </div>
            </div>
        </div>
      ) : (
        /* Workspace (Split View) */
        <div className="flex-1 flex flex-col h-full overflow-hidden">
            
            {/* 1. Top: Preview Area (Flex-1 to take available space) */}
            <div className="relative flex-1 bg-gray-100 flex items-center justify-center overflow-hidden bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] shadow-inner">
                <div className="w-full h-full p-6 flex items-center justify-center">
                    {selectedImage ? (
                        <WatermarkCanvas
                            ref={canvasRef}
                            image={selectedImage}
                            config={globalConfig}
                            className="max-w-full max-h-full object-contain shadow-2xl"
                        />
                    ) : (
                        <div className="text-gray-400 flex flex-col items-center">
                            <ImageIcon className="w-10 h-10 mb-2 opacity-50" />
                            <span>无预览图片</span>
                        </div>
                    )}
                </div>
            </div>

            {/* 2. Middle: Image Slider Strip (Fixed Height) */}
            <div className="h-24 bg-white border-t border-b border-gray-200 shrink-0 flex items-center px-4 gap-3 overflow-x-auto overflow-y-hidden whitespace-nowrap scrollbar-hide">
                {/* Upload Button */}
                <button 
                    onClick={triggerUpload}
                    className="w-16 h-16 rounded-xl border-2 border-dashed border-blue-300 bg-blue-50 text-blue-500 flex flex-col items-center justify-center gap-1 shrink-0 active:scale-95 transition-transform"
                >
                    <Plus className="w-6 h-6" />
                </button>

                {/* Thumbnails */}
                {images.map(img => (
                    <div 
                        key={img.id}
                        onClick={() => setSelectedId(img.id)}
                        className={`relative w-16 h-16 rounded-xl overflow-hidden cursor-pointer shrink-0 transition-all border-2
                            ${selectedId === img.id ? 'border-blue-600 ring-2 ring-blue-100' : 'border-transparent opacity-70'}
                        `}
                    >
                        <img src={img.previewUrl} alt="" className="w-full h-full object-cover" />
                        
                        {/* Delete Button (Small overlay) */}
                        {selectedId === img.id && (
                            <button 
                                onClick={(e) => requestDelete(e, img.id)}
                                className="absolute top-0.5 right-0.5 bg-black/50 text-white rounded-full p-0.5 hover:bg-red-500 transition-colors"
                            >
                                <X className="w-3 h-3" />
                            </button>
                        )}
                    </div>
                ))}
            </div>

            {/* 3. Bottom: Controls (Fixed Height Portion ~40%) */}
            <div className="h-[40%] shrink-0 bg-white z-10 shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
                <Controls 
                    config={globalConfig} 
                    onChange={updateGlobalConfig}
                />
            </div>
        </div>
      )}
    </div>
  );
};

export default App;