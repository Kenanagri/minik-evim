import React, { useState } from 'react';
import { Download, Smartphone } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export const PWAInstallButton: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) return null;

  return (
    <>
      <button
        type="button"
        onClick={() => {
          if (isInstallable) {
            install();
          } else {
            setShowGuide(true);
          }
        }}
        className="flex h-9 cursor-pointer items-center gap-1.5 rounded-xl border border-[#3D9970]/40 bg-[#E8F7EF] px-2.5 text-xs font-extrabold text-[#2A6F4E] transition hover:bg-[#D4F0E1] whitespace-nowrap"
        title="Android tablet / telefona uygulama olarak yükle"
      >
        {isInstallable ? <Download className="h-4 w-4" /> : <Smartphone className="h-4 w-4" />}
        <span className="hidden lg:inline">Tablete Kur</span>
      </button>

      {showGuide && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#2E2018]/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-sm rounded-2xl border-2 border-[#4A3528]/15 bg-[#FFFBF4] p-5 shadow-2xl">
            <h3 className="font-display text-lg font-bold text-[#4A3528]">
              Android Tablete Yükleme
            </h3>
            {isIOS ? (
              <p className="mt-2 text-sm font-semibold text-[#6E5648]">
                Safari&apos;de <strong>Paylaş</strong> simgesine dokunun ve <strong>Ana Ekrana Ekle</strong> seçeneğini seçin.
              </p>
            ) : (
              <div className="mt-2 space-y-2 text-sm font-semibold text-[#6E5648]">
                <p>
                  1. Android tablette oyunu <strong>Chrome</strong> tarayıcısında açın.
                </p>
                <p>
                  2. Sağ üstteki <strong>⋮ Menü</strong> simgesine dokunun.
                </p>
                <p>
                  3. <strong>Ana ekrana ekle / Uygulamayı yükle</strong> seçeneğini seçin. Oyun tam ekran ve çevrimdışı çalışacaktır!
                </p>
              </div>
            )}
            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="mt-4 w-full cursor-pointer rounded-xl bg-[#3D9970] py-2.5 text-sm font-extrabold text-white hover:bg-[#31825D]"
            >
              Tamam
            </button>
          </div>
        </div>
      )}
    </>
  );
};
