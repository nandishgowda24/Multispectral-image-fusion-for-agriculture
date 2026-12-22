import React, { useEffect, useRef, useState } from 'react';
import { Camera, X, Check, RotateCcw, FlipHorizontal, Smartphone, AlertCircle } from 'lucide-react';

interface CameraCaptureModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPhotoCaptured: (file: File) => void;
  t: (key: string) => string;
}

export const CameraCaptureModal: React.FC<CameraCaptureModalProps> = ({
  isOpen,
  onClose,
  onPhotoCaptured,
  t
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [facingMode, setFacingMode] = useState<'environment' | 'user'>('environment');
  const [capturedDataUrl, setCapturedDataUrl] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isStarting, setIsStarting] = useState(false);

  // Start Camera Stream
  const startCamera = async (mode: 'environment' | 'user') => {
    stopCamera();
    setErrorMsg(null);
    setIsStarting(true);

    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error('Camera access is not supported by your browser.');
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: { ideal: mode },
          width: { ideal: 1920 },
          height: { ideal: 1080 }
        },
        audio: false
      });

      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
    } catch (err: any) {
      console.warn('Live camera stream error:', err);
      setErrorMsg(
        err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError'
          ? 'Camera permission denied. Please allow camera access in browser settings or tap "Open Phone Camera" below.'
          : 'Could not start live camera feed. You can still use your phone camera using the button below.'
      );
    } finally {
      setIsStarting(false);
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
  };

  useEffect(() => {
    if (isOpen) {
      setCapturedDataUrl(null);
      startCamera(facingMode);
    } else {
      stopCamera();
    }
    return () => {
      stopCamera();
    };
  }, [isOpen, facingMode]);

  // Handle Capture snapshot from video stream
  const handleSnap = () => {
    if (!videoRef.current) return;
    const video = videoRef.current;

    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth || 1280;
    canvas.height = video.videoHeight || 720;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL('image/jpeg', 0.92);
    setCapturedDataUrl(dataUrl);
    stopCamera();
  };

  // Retake photo
  const handleRetake = () => {
    setCapturedDataUrl(null);
    startCamera(facingMode);
  };

  // Confirm and use captured photo
  const handleConfirm = () => {
    if (!capturedDataUrl) return;

    fetch(capturedDataUrl)
      .then(res => res.blob())
      .then(blob => {
        const file = new File(
          [blob],
          `Field_Camera_${Date.now()}.jpg`,
          { type: 'image/jpeg' }
        );
        onPhotoCaptured(file);
        handleClose();
      })
      .catch(err => {
        console.error('Failed to convert snapshot blob', err);
        handleClose();
      });
  };

  // Flip between front/back camera
  const handleToggleFacingMode = () => {
    setFacingMode(prev => (prev === 'environment' ? 'user' : 'environment'));
  };

  // Direct native mobile file capture fallback
  const handleNativeCameraCapture = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      onPhotoCaptured(file);
      handleClose();
    }
  };

  const handleClose = () => {
    stopCamera();
    setCapturedDataUrl(null);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 animate-fade-in">
      <div className="bg-gray-900 text-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-gray-700 flex flex-col max-h-[92vh]">
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-800 bg-gray-950/80">
          <div className="flex items-center gap-2">
            <span className="p-2 bg-emerald-500/20 text-emerald-400 rounded-xl">
              <Camera className="w-5 h-5" />
            </span>
            <div>
              <h3 className="font-bold text-white text-base leading-tight">
                {t('cameraTitle')}
              </h3>
              <p className="text-xs text-gray-400">Position camera toward crop foliage</p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClose}
            className="p-2 text-gray-400 hover:text-white rounded-xl hover:bg-gray-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Viewfinder Content Area */}
        <div className="relative flex-1 bg-black aspect-[4/3] flex items-center justify-center overflow-hidden min-h-[300px]">
          {/* Native Hidden Mobile Camera Input */}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            capture="environment"
            onChange={handleNativeCameraCapture}
            className="hidden"
          />

          {/* Captured Preview Mode */}
          {capturedDataUrl ? (
            <div className="relative w-full h-full">
              <img
                src={capturedDataUrl}
                alt="Captured Field"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 left-3 px-3 py-1 bg-emerald-600/90 text-white rounded-full text-xs font-bold shadow-md">
                ✓ Photo Ready
              </div>
            </div>
          ) : errorMsg ? (
            /* Error & Native Camera Fallback Card */
            <div className="p-6 text-center space-y-4 max-w-sm">
              <div className="w-16 h-16 rounded-3xl bg-amber-500/20 text-amber-400 flex items-center justify-center mx-auto text-2xl">
                <Smartphone className="w-8 h-8" />
              </div>
              <p className="text-xs text-gray-300 leading-relaxed font-medium">
                {errorMsg}
              </p>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-full py-3.5 px-5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm shadow-lg transition flex items-center justify-center gap-2"
              >
                <Camera className="w-5 h-5" />
                <span>Open Phone Camera App</span>
              </button>
            </div>
          ) : (
            /* Live Camera Feed */
            <div className="relative w-full h-full flex items-center justify-center">
              <video
                ref={videoRef}
                playsInline
                autoPlay
                muted
                className="w-full h-full object-cover"
              />

              {/* Viewfinder Overlay Guide Grid */}
              <div className="absolute inset-4 border border-white/30 rounded-2xl pointer-events-none flex flex-col justify-between p-4">
                <div className="flex justify-between">
                  <span className="w-4 h-4 border-t-2 border-l-2 border-emerald-400" />
                  <span className="w-4 h-4 border-t-2 border-r-2 border-emerald-400" />
                </div>
                <div className="text-center text-[11px] text-white/70 font-semibold bg-black/40 py-1 px-3 rounded-full self-center backdrop-blur-xs">
                  Center crop canopy in frame
                </div>
                <div className="flex justify-between">
                  <span className="w-4 h-4 border-b-2 border-l-2 border-emerald-400" />
                  <span className="w-4 h-4 border-b-2 border-r-2 border-emerald-400" />
                </div>
              </div>

              {/* Flip camera button */}
              <button
                type="button"
                onClick={handleToggleFacingMode}
                className="absolute top-4 right-4 p-2.5 rounded-full bg-black/50 hover:bg-black/80 text-white backdrop-blur-md transition shadow-md"
                title="Switch Camera (Front/Back)"
              >
                <FlipHorizontal className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>

        {/* Modal Bottom Controls */}
        <div className="p-4 sm:p-5 bg-gray-950/90 border-t border-gray-800 flex flex-col gap-3">
          {capturedDataUrl ? (
            /* Retake & Use Photo Controls */
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleRetake}
                className="flex-1 py-3.5 px-4 rounded-2xl bg-gray-800 hover:bg-gray-700 text-gray-200 font-bold text-sm transition flex items-center justify-center gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Retake</span>
              </button>

              <button
                type="button"
                onClick={handleConfirm}
                className="flex-1 py-3.5 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm shadow-farmer transition flex items-center justify-center gap-2"
              >
                <Check className="w-5 h-5" />
                <span>Use This Photo</span>
              </button>
            </div>
          ) : (
            /* Live Capture Trigger Buttons */
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
              {/* Native Mobile Camera Shortcut */}
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-full sm:w-auto text-xs text-gray-400 hover:text-emerald-400 font-semibold py-2 px-3 rounded-xl hover:bg-gray-800 transition flex items-center justify-center gap-1.5"
              >
                <Smartphone className="w-4 h-4" />
                <span>Phone Camera App</span>
              </button>

              {/* Big Shutter Button */}
              <button
                type="button"
                onClick={handleSnap}
                disabled={isStarting || !!errorMsg}
                className="w-16 h-16 rounded-full bg-white hover:bg-gray-200 text-gray-950 p-1 shadow-2xl transition-all transform active:scale-95 flex items-center justify-center disabled:opacity-50 disabled:pointer-events-none self-center"
                title="Capture Photo"
              >
                <div className="w-13 h-13 rounded-full border-2 border-gray-950 bg-emerald-500 hover:bg-emerald-600 transition flex items-center justify-center text-white">
                  <Camera className="w-6 h-6" />
                </div>
              </button>

              <button
                type="button"
                onClick={handleClose}
                className="w-full sm:w-auto text-xs text-gray-400 hover:text-white font-semibold py-2 px-3 rounded-xl hover:bg-gray-800 transition"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
