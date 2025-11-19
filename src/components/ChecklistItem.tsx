import React, { useRef, useState } from 'react';
import { InspectionItemData, InspectionStatus } from '../types';
import { Camera, AlertCircle, Check, Ban, Trash2, Image as ImageIcon } from 'lucide-react';

interface ChecklistItemProps {
  item: InspectionItemData;
  onChange: (updatedItem: InspectionItemData) => void;
}

export const ChecklistItem: React.FC<ChecklistItemProps> = ({ item, onChange }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isCompressing, setIsCompressing] = useState(false);
  
  const handleStatusChange = (status: InspectionStatus) => {
    onChange({ ...item, status });
  };

  const handleCommentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onChange({ ...item, comments: e.target.value });
  };

  const handlePhotoClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsCompressing(true);
    try {
      const compressedPhoto = await compressImage(file);
      onChange({ 
        ...item, 
        hasPhoto: true,
        photo: compressedPhoto
      });
    } catch (error) {
      console.error("Error processing image", error);
      alert("Failed to process image. Please try again.");
    } finally {
      setIsCompressing(false);
      // Reset input so same file can be selected again if needed
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const removePhoto = () => {
    onChange({
      ...item,
      hasPhoto: false,
      photo: undefined
    });
  };

  return (
    <div className="border-b border-slate-100 last:border-0 py-4 break-inside-avoid">
      <div className="flex flex-col md:flex-row md:items-start gap-4">
        
        {/* Label */}
        <div className="flex-1">
          <p className="font-medium text-slate-900 mb-2 text-base leading-relaxed">{item.label}</p>
          
          {/* Comments */}
          {(item.status === 'Fail' || item.status === 'NA' || item.comments.length > 0) && (
            <textarea
              placeholder="Engineer's Findings / Comments..."
              value={item.comments}
              onChange={handleCommentChange}
              className="w-full mt-2 p-3 text-sm border border-slate-300 rounded-lg bg-slate-50 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all shadow-inner"
              rows={2}
            />
          )}

          {/* Photo Preview */}
          {item.hasPhoto && item.photo && (
            <div className="mt-3 relative inline-block group">
              <img 
                src={item.photo} 
                alt="Evidence" 
                className="h-32 w-auto rounded-lg border border-slate-200 shadow-sm object-cover" 
              />
              <button
                onClick={removePhoto}
                className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full shadow-md opacity-90 hover:opacity-100 transition-opacity"
                title="Remove Photo"
              >
                <Trash2 size={14} />
              </button>
            </div>
          )}
        </div>

        {/* Controls */}
        <div className="flex flex-col gap-2 min-w-[220px]">
          
          {/* Status Buttons */}
          <div className="flex bg-slate-100 rounded-lg p-1.5 gap-1">
            <button
              onClick={() => handleStatusChange('Pass')}
              className={`flex-1 py-3 px-2 rounded-md text-sm font-bold flex justify-center items-center gap-1 transition-all active:scale-95 ${
                item.status === 'Pass' 
                  ? 'bg-green-500 text-white shadow-md' 
                  : 'text-slate-500 hover:bg-slate-200'
              }`}
            >
              <Check size={18} />
              <span className="hidden sm:inline">Pass</span>
            </button>
            
            <button
              onClick={() => handleStatusChange('Fail')}
              className={`flex-1 py-3 px-2 rounded-md text-sm font-bold flex justify-center items-center gap-1 transition-all active:scale-95 ${
                item.status === 'Fail' 
                  ? 'bg-red-500 text-white shadow-md' 
                  : 'text-slate-500 hover:bg-slate-200'
              }`}
            >
              <AlertCircle size={18} />
              <span className="hidden sm:inline">Fail</span>
            </button>

            <button
              onClick={() => handleStatusChange('NA')}
              className={`flex-1 py-3 px-2 rounded-md text-sm font-bold flex justify-center items-center gap-1 transition-all active:scale-95 ${
                item.status === 'NA' 
                  ? 'bg-slate-500 text-white shadow-md' 
                  : 'text-slate-500 hover:bg-slate-200'
              }`}
            >
              <Ban size={18} />
              <span className="hidden sm:inline">N/A</span>
            </button>
          </div>

          {/* Photo Action */}
          {(item.status === 'Fail' || item.status === 'NA') && (
            <div className="mt-2 animate-in fade-in slide-in-from-top-1">
               <input
                 type="file"
                 accept="image/*"
                 capture="environment"
                 ref={fileInputRef}
                 className="hidden"
                 onChange={handleFileChange}
               />
               <button 
                 type="button"
                 onClick={handlePhotoClick}
                 disabled={isCompressing}
                 className={`w-full flex items-center justify-center gap-2 py-3 rounded-md text-sm font-medium border transition-colors active:bg-slate-100 ${
                   item.hasPhoto 
                    ? 'bg-blue-50 border-blue-200 text-blue-700' 
                    : 'bg-white border-slate-300 text-slate-600 hover:bg-slate-50'
                 }`}
               >
                 {isCompressing ? (
                    <span className="animate-pulse">Processing...</span>
                 ) : (
                   <>
                     {item.hasPhoto ? <ImageIcon size={18} /> : <Camera size={18} />}
                     {item.hasPhoto ? 'Retake Photo' : 'Add Photo Evidence'}
                   </>
                 )}
               </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

// Helper to compress images to prevent LocalStorage quota exceeded errors
const compressImage = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target?.result as string;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const MAX_WIDTH = 800;
        const MAX_HEIGHT = 800;
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > MAX_WIDTH) {
            height *= MAX_WIDTH / width;
            width = MAX_WIDTH;
          }
        } else {
          if (height > MAX_HEIGHT) {
            width *= MAX_HEIGHT / height;
            height = MAX_HEIGHT;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
            reject(new Error("Could not get canvas context"));
            return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        // 0.7 quality is a good balance for documents
        resolve(canvas.toDataURL('image/jpeg', 0.7));
      };
      img.onerror = (err) => reject(err);
    };
    reader.onerror = (err) => reject(err);
  });
};