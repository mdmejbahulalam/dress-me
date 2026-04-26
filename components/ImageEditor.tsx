
import React, { useState } from 'react';
import { ImageUpload } from './common/ImageUpload';
import { editImage } from '../services/geminiService';

export const ImageEditor: React.FC = () => {
  const [sourceImage, setSourceImage] = useState<string | null>(null);
  const [editedImage, setEditedImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleEdit = async () => {
    if (!sourceImage || !prompt.trim()) {
      setError("Please upload an image and enter a description of what you'd like to change.");
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const result = await editImage(sourceImage, prompt);
      setEditedImage(result);
    } catch (err: any) {
      setError(err.message || "Failed to edit image.");
    } finally {
      setLoading(false);
    }
  };

  const clearEditor = () => {
    setSourceImage(null);
    setEditedImage(null);
    setPrompt('');
    setError(null);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Magic Image Editor</h1>
        <p className="text-gray-500">Transform your images using natural language prompts.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Original Image */}
        <div className="space-y-4">
          <ImageUpload 
            label="Original Photo" 
            image={sourceImage} 
            onImageChange={(base64) => {
              setSourceImage(base64);
              setEditedImage(null);
            }} 
          />
          {!editedImage && sourceImage && (
             <div className="bg-indigo-50 p-4 rounded-2xl border border-indigo-100 flex items-start gap-3">
              <svg className="w-5 h-5 text-indigo-600 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              <p className="text-sm text-indigo-700">
                Type what you want to change below. For example: "Add a retro filter", "Change the shirt color to blue", or "Remove the background".
              </p>
            </div>
          )}
        </div>

        {/* Edited Result */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-gray-700">Edited Transformation</label>
          <div className="relative aspect-square rounded-2xl border-2 border-gray-100 bg-gray-50 flex items-center justify-center overflow-hidden shadow-inner">
            {editedImage ? (
              <>
                <img src={editedImage} alt="Edited" className="w-full h-full object-cover" />
                <button 
                  onClick={() => {
                    const link = document.createElement('a');
                    link.href = editedImage;
                    link.download = 'edited-fitstyle.png';
                    link.click();
                  }}
                  className="absolute bottom-4 right-4 bg-white/90 hover:bg-white p-2 rounded-full shadow-lg transition-transform hover:scale-110"
                  title="Download Image"
                >
                  <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                </button>
              </>
            ) : loading ? (
              <div className="text-center p-6 flex flex-col items-center">
                <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mb-4"></div>
                <p className="text-sm text-gray-500 font-medium">Gemini is processing your request...</p>
              </div>
            ) : (
              <div className="text-center p-6 text-gray-400">
                <svg className="mx-auto h-12 w-12 opacity-20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
                <p className="mt-2 text-sm font-medium">Result will appear here</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Editor Controls */}
      <div className="bg-white p-6 rounded-3xl shadow-xl border-t">
        <div className="flex flex-col gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase mb-2">Your Instruction</label>
            <div className="relative">
              <textarea 
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleEdit();
                  }
                }}
                placeholder="Describe the changes you want to make..."
                className="w-full px-6 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all resize-none pr-12"
                rows={2}
              />
              <button
                onClick={handleEdit}
                disabled={loading || !sourceImage || !prompt.trim()}
                className="absolute right-3 bottom-3 p-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 disabled:bg-gray-200 disabled:text-gray-400 transition-all shadow-md"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </button>
            </div>
          </div>
          
          {error && (
            <div className="text-red-500 text-sm flex items-center gap-2">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
              {error}
            </div>
          )}

          <div className="flex justify-between items-center">
            <div className="flex gap-2">
              {['Retro filter', 'Black and white', 'Remove person', 'Add sunset'].map((chip) => (
                <button
                  key={chip}
                  onClick={() => setPrompt(chip)}
                  className="px-3 py-1 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-full text-xs font-medium transition-colors"
                >
                  {chip}
                </button>
              ))}
            </div>
            <button 
              onClick={clearEditor}
              className="text-gray-400 hover:text-red-500 text-sm font-medium transition-colors flex items-center gap-1"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
              Reset
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
