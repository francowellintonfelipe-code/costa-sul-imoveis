import { useState, useRef } from 'react';
import {
  UploadCloud,
  Loader2,
  AlertCircle,
  ImageIcon,
  FileText,
  X,
  CheckCircle2,
} from 'lucide-react';
import { uploadApi, ApiError, API_URL } from '@/lib/api';

interface UploadedFile {
  name: string;
  url: string;
  isImage: boolean;
}

export default function UploadArea() {
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [uploaded, setUploaded] = useState<UploadedFile | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const isImage = (f: File) => f.type.startsWith('image/');

  const handleSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0] || null;
    setFile(selected);
    setError(null);
    setUploaded(null);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const dropped = e.dataTransfer.files?.[0] || null;
    setFile(dropped);
    setError(null);
    setUploaded(null);
  };

  const handleUpload = async () => {
    if (!file) return;
    setError(null);
    setUploading(true);
    try {
      const url = await uploadApi.upload(file);
      setUploaded({ name: file.name, url: `${API_URL}${url}`, isImage: isImage(file) });
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError('Não foi possível enviar o arquivo. Tente novamente.');
      }
    } finally {
      setUploading(false);
    }
  };

  const reset = () => {
    setFile(null);
    setUploaded(null);
    setError(null);
    if (inputRef.current) inputRef.current.value = '';
  };

  return (
    <div className="bg-white rounded-2xl border border-sand-100 shadow-sm p-6">
      <div className="flex items-center gap-2.5 mb-5">
        <div className="w-10 h-10 rounded-xl bg-gold-100 flex items-center justify-center">
          <UploadCloud className="w-5 h-5 text-gold-700" />
        </div>
        <div>
          <h3 className="font-serif text-lg font-semibold text-navy-900 leading-none">
            Upload de Arquivo
          </h3>
          <p className="text-navy-400 text-xs mt-1">
            Selecione uma imagem ou arquivo para enviar
          </p>
        </div>
      </div>

      {error && (
        <div className="flex items-start gap-2.5 bg-red-50 border border-red-200 text-red-700 rounded-xl p-3.5 mb-4 text-sm">
          <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {uploaded ? (
        <div className="space-y-4">
          <div className="flex items-start gap-2.5 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-xl p-3.5 text-sm">
            <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" />
            <span>Arquivo enviado com sucesso!</span>
          </div>

          <div className="rounded-xl overflow-hidden border border-sand-100 bg-sand-50 p-4">
            {uploaded.isImage ? (
              <div className="space-y-3">
                <img
                  src={uploaded.url}
                  alt={uploaded.name}
                  className="w-full max-h-72 object-contain rounded-lg bg-white"
                />
                <p className="text-navy-500 text-xs text-center truncate">{uploaded.name}</p>
              </div>
            ) : (
              <a
                href={uploaded.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 bg-white rounded-lg border border-sand-100 hover:border-gold-300 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-navy-50 flex items-center justify-center flex-shrink-0">
                  <FileText className="w-5 h-5 text-navy-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-navy-900 text-sm font-semibold truncate">{uploaded.name}</p>
                  <p className="text-gold-600 text-xs">Abrir arquivo</p>
                </div>
              </a>
            )}
            <p className="text-navy-300 text-xs mt-3 break-all">{uploaded.url}</p>
          </div>

          <button
            onClick={reset}
            className="w-full inline-flex items-center justify-center gap-2 bg-sand-50 hover:bg-sand-100 text-navy-700 px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors"
          >
            <X className="w-4 h-4" />
            Enviar outro arquivo
          </button>
        </div>
      ) : (
        <>
          <div
            onClick={() => inputRef.current?.click()}
            onDrop={handleDrop}
            onDragOver={(e) => e.preventDefault()}
            className="cursor-pointer border-2 border-dashed border-sand-200 hover:border-gold-400 rounded-xl p-8 text-center transition-colors group"
          >
            <div className="w-14 h-14 rounded-2xl bg-sand-50 group-hover:bg-gold-100 flex items-center justify-center mx-auto mb-3 transition-colors">
              {file ? (
                isImage(file) ? (
                  <ImageIcon className="w-7 h-7 text-gold-600" />
                ) : (
                  <FileText className="w-7 h-7 text-navy-500" />
                )
              ) : (
                <UploadCloud className="w-7 h-7 text-navy-400 group-hover:text-gold-600 transition-colors" />
              )}
            </div>
            {file ? (
              <>
                <p className="text-navy-900 text-sm font-semibold truncate">{file.name}</p>
                <p className="text-navy-400 text-xs mt-1">
                  {(file.size / 1024).toFixed(1)} KB — clique para trocar
                </p>
              </>
            ) : (
              <>
                <p className="text-navy-700 text-sm font-medium">
                  Clique para selecionar ou arraste um arquivo
                </p>
                <p className="text-navy-400 text-xs mt-1">Imagens, PDFs, documentos...</p>
              </>
            )}
          </div>

          <input
            ref={inputRef}
            type="file"
            onChange={handleSelect}
            className="hidden"
            accept="image/*,.pdf,.doc,.docx,.txt,.zip"
          />

          <button
            onClick={handleUpload}
            disabled={!file || uploading}
            className="w-full mt-4 inline-flex items-center justify-center gap-2 bg-navy-900 hover:bg-navy-800 disabled:opacity-50 disabled:cursor-not-allowed text-white px-5 py-3 rounded-xl text-sm font-semibold transition-all duration-300"
          >
            {uploading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <UploadCloud className="w-4 h-4" />
            )}
            {uploading ? 'Enviando...' : 'Enviar Arquivo'}
          </button>
        </>
      )}
    </div>
  );
}
